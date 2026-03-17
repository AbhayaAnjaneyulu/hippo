const express = require('express')
const Product = require('../models/Product')
const { protect, adminOnly } = require('../middleware/authMiddleware')

const router = express.Router()

// ─── GET /api/products ────────────────────────────────────────────────────────
// Query: ?featured=true&category=graphic&limit=8&page=1&sort=-createdAt&search=neon
router.get('/', async (req, res) => {
  try {
    const {
      featured,
      category,
      limit = 20,
      page = 1,
      sort = '-createdAt',
      search,
      minPrice,
      maxPrice,
      size,
      color,
    } = req.query

    const filter = {}

    if (featured === 'true') filter.isFeatured = true
    if (category) filter.category = category
    if (size) filter.sizes = { $in: [size] }

    if (minPrice || maxPrice) {
      filter.price = {}
      if (minPrice) filter.price.$gte = Number(minPrice)
      if (maxPrice) filter.price.$lte = Number(maxPrice)
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } },
      ]
    }

    const skip = (Number(page) - 1) * Number(limit)
    const total = await Product.countDocuments(filter)
    const products = await Product.find(filter)
      .sort(sort)
      .skip(skip)
      .limit(Number(limit))

    res.json({
      products,
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
    })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
})

// ─── GET /api/products/:id ────────────────────────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }
    res.json({ product })
  } catch (err) {
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Product not found' })
    }
    res.status(500).json({ message: 'Server error' })
  }
})

// ─── POST /api/products (admin only) ─────────────────────────────────────────
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const product = await Product.create(req.body)
    res.status(201).json({ message: 'Product created', product })
  } catch (err) {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map((e) => e.message)
      return res.status(400).json({ message: messages[0] })
    }
    res.status(500).json({ message: 'Server error' })
  }
})

// ─── PUT /api/products/:id (admin only) ──────────────────────────────────────
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }
    res.json({ message: 'Product updated', product })
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// ─── DELETE /api/products/:id (admin only) ───────────────────────────────────
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id)
    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }
    res.json({ message: 'Product deleted' })
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// ─── POST /api/products/:id/reviews ──────────────────────────────────────────
router.post('/:id/reviews', protect, async (req, res) => {
  try {
    const { rating, comment } = req.body
    const product = await Product.findById(req.params.id)

    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }

    // Check for existing review
    const already = product.reviews.find(
      (r) => r.user?.toString() === req.user._id.toString()
    )
    if (already) {
      return res.status(400).json({ message: 'You have already reviewed this product' })
    }

    product.reviews.push({
      user:    req.user._id,
      name:    req.user.name,
      rating:  Number(rating),
      comment,
    })

    product.calculateRating()
    await product.save()

    res.status(201).json({ message: 'Review added', product })
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router
