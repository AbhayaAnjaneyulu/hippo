const express = require('express')
const Order   = require('../models/Order')
const Product = require('../models/Product')
const { protect, adminOnly } = require('../middleware/authMiddleware')

const router = express.Router()

// ─── POST /api/orders ─────────────────────────────────────────────────────────
router.post('/', protect, async (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod } = req.body

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'No order items provided' })
    }

    if (!shippingAddress) {
      return res.status(400).json({ message: 'Shipping address is required' })
    }

    // Calculate prices
    let itemsPrice = 0
    const orderItems = []

    for (const item of items) {
      const product = await Product.findById(item.product)
      if (!product) {
        return res.status(404).json({ message: `Product ${item.product} not found` })
      }
      if (product.stock < item.quantity) {
        return res.status(400).json({
          message: `Insufficient stock for ${product.name}. Available: ${product.stock}`,
        })
      }

      orderItems.push({
        product:       product._id,
        name:          product.name,
        price:         product.price,
        quantity:      item.quantity,
        selectedSize:  item.selectedSize,
        selectedColor: item.selectedColor,
      })

      itemsPrice += product.price * item.quantity

      // Decrease stock
      product.stock -= item.quantity
      await product.save()
    }

    const shippingPrice = itemsPrice >= 50 ? 0 : 8.99
    const taxPrice      = +(itemsPrice * 0.08).toFixed(2)
    const totalPrice    = +(itemsPrice + shippingPrice + taxPrice).toFixed(2)

    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      shippingAddress,
      paymentMethod: paymentMethod || 'card',
      itemsPrice,
      shippingPrice,
      taxPrice,
      totalPrice,
    })

    await order.populate('items.product', 'name images')

    res.status(201).json({ message: 'Order placed successfully', order })
  } catch (err) {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map((e) => e.message)
      return res.status(400).json({ message: messages[0] })
    }
    res.status(500).json({ message: 'Server error', error: err.message })
  }
})

// ─── GET /api/orders/my-orders ────────────────────────────────────────────────
router.get('/my-orders', protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate('items.product', 'name images colors')
      .sort('-createdAt')
    res.json({ orders })
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// ─── GET /api/orders/:id ──────────────────────────────────────────────────────
router.get('/:id', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('user', 'name email')
      .populate('items.product', 'name images colors')

    if (!order) {
      return res.status(404).json({ message: 'Order not found' })
    }

    // Only owner or admin can view
    if (
      order.user._id.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({ message: 'Not authorized to view this order' })
    }

    res.json({ order })
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// ─── PUT /api/orders/:id/pay ──────────────────────────────────────────────────
router.put('/:id/pay', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
    if (!order) {
      return res.status(404).json({ message: 'Order not found' })
    }

    order.isPaid = true
    order.paidAt = new Date()
    order.status = 'processing'
    order.paymentResult = {
      id:         req.body.id,
      status:     req.body.status,
      updateTime: req.body.update_time,
      email:      req.body.payer?.email_address,
    }

    const updated = await order.save()
    res.json({ message: 'Order paid successfully', order: updated })
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// ─── GET /api/orders (admin only) ────────────────────────────────────────────
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query
    const filter = {}
    if (status) filter.status = status

    const skip = (Number(page) - 1) * Number(limit)
    const total = await Order.countDocuments(filter)
    const orders = await Order.find(filter)
      .populate('user', 'name email')
      .sort('-createdAt')
      .skip(skip)
      .limit(Number(limit))

    res.json({ orders, total, page: Number(page), pages: Math.ceil(total / Number(limit)) })
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// ─── PUT /api/orders/:id/status (admin only) ─────────────────────────────────
router.put('/:id/status', protect, adminOnly, async (req, res) => {
  try {
    const { status } = req.body
    const order = await Order.findById(req.params.id)
    if (!order) {
      return res.status(404).json({ message: 'Order not found' })
    }

    order.status = status
    if (status === 'delivered') {
      order.isDelivered = true
      order.deliveredAt = new Date()
    }

    const updated = await order.save()
    res.json({ message: 'Order status updated', order: updated })
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router
