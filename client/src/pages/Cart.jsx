import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, ArrowLeft, Tag } from 'lucide-react'
import useStore from '../store/useStore'
import toast from 'react-hot-toast'

export default function Cart() {
  const navigate = useNavigate()
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart, user } = useStore()
  const total = cartTotal()

  const handleCheckout = () => {
    if (!user) {
      toast.error('Please login to checkout!')
      navigate('/login')
      return
    }
    toast.success('Proceeding to checkout...')
  }

  if (cart.length === 0) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center px-6 pt-20"
        style={{ background: '#050505' }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="text-center"
        >
          <div
            className="text-8xl mb-6"
            style={{ filter: 'drop-shadow(0 0 20px rgba(0,212,255,0.4))' }}
          >
            🛒
          </div>
          <h2 className="font-display font-black text-4xl mb-3">Cart is Empty</h2>
          <p className="text-white/40 font-body text-lg mb-8">
            Time to find something wild.
          </p>
          <Link to="/products">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="btn-primary flex items-center gap-2 mx-auto px-8 py-4"
            >
              Shop Now <ArrowRight size={16} />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    )
  }

  const shipping = total >= 50 ? 0 : 8.99
  const tax = total * 0.08
  const orderTotal = total + shipping + tax

  return (
    <div className="min-h-screen pt-24 pb-16 px-6" style={{ background: '#050505' }}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-white/40 hover:text-white text-sm font-display mb-6 transition"
          >
            <ArrowLeft size={14} />
            Continue Shopping
          </Link>
          <div className="flex items-center justify-between">
            <h1 className="font-display font-black text-5xl">Your Cart</h1>
            <button
              onClick={() => { clearCart(); toast.success('Cart cleared') }}
              className="text-white/30 hover:text-red-400 text-sm font-display transition flex items-center gap-1"
            >
              <Trash2 size={14} /> Clear All
            </button>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* ── Cart Items ── */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence initial={false}>
              {cart.map((item, index) => (
                <motion.div
                  key={item.key}
                  layout
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 30, height: 0, marginBottom: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="flex gap-5 p-5 rounded-2xl border border-white/5"
                  style={{ background: '#111' }}
                >
                  {/* Image */}
                  <Link to={`/products/${item.product._id}`}>
                    <div
                      className="w-24 h-24 rounded-xl flex-shrink-0 flex items-center justify-center text-4xl"
                      style={{
                        background: item.selectedColor
                          ? `${item.selectedColor}22`
                          : '#1a1a1a',
                        border: `1px solid ${item.selectedColor || '#333'}33`,
                      }}
                    >
                      <span
                        style={{
                          filter: `drop-shadow(0 0 10px ${item.selectedColor || '#00d4ff'})`,
                        }}
                      >
                        👕
                      </span>
                    </div>
                  </Link>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <Link to={`/products/${item.product._id}`}>
                      <h3 className="font-display font-bold text-base hover:text-primary transition">
                        {item.product.name}
                      </h3>
                    </Link>

                    <div className="flex items-center gap-3 mt-1.5">
                      {item.selectedSize && (
                        <span
                          className="text-xs font-display font-bold px-2 py-0.5 rounded border border-white/10"
                          style={{ color: 'rgba(255,255,255,0.5)' }}
                        >
                          {item.selectedSize}
                        </span>
                      )}
                      {item.selectedColor && (
                        <span className="flex items-center gap-1 text-xs text-white/40 font-body">
                          <span
                            className="w-3 h-3 rounded-full border border-white/20 inline-block"
                            style={{ background: item.selectedColor }}
                          />
                          {item.product.colors?.find((c) => c.hex === item.selectedColor)?.name || 'Color'}
                        </span>
                      )}
                    </div>

                    <p
                      className="font-display font-black text-xl mt-2"
                      style={{ color: '#00d4ff' }}
                    >
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </p>
                  </div>

                  {/* Controls */}
                  <div className="flex flex-col items-end justify-between">
                    <button
                      onClick={() => {
                        removeFromCart(item.key)
                        toast.success('Item removed')
                      }}
                      className="text-white/25 hover:text-red-400 transition"
                    >
                      <Trash2 size={16} />
                    </button>

                    <div
                      className="flex items-center gap-1 rounded-lg border border-white/10 overflow-hidden"
                      style={{ background: '#1a1a1a' }}
                    >
                      <button
                        onClick={() => updateQuantity(item.key, item.quantity - 1)}
                        className="px-3 py-2 text-white/50 hover:text-white transition"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="px-3 font-display font-bold text-sm min-w-[2rem] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.key, item.quantity + 1)}
                        className="px-3 py-2 text-white/50 hover:text-white transition"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* ── Order Summary ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div
              className="rounded-2xl p-6 border border-white/5 sticky top-24"
              style={{ background: '#111' }}
            >
              <h2 className="font-display font-black text-xl mb-6 flex items-center gap-2">
                <ShoppingBag size={20} className="text-primary" />
                Order Summary
              </h2>

              {/* Promo Code */}
              <div className="mb-6">
                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                    <input
                      type="text"
                      placeholder="Promo code"
                      className="w-full pl-9 pr-3 py-2.5 rounded-lg text-sm font-body"
                    />
                  </div>
                  <button className="px-4 py-2.5 rounded-lg font-display font-bold text-xs border border-primary text-primary hover:bg-primary hover:text-dark transition">
                    Apply
                  </button>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between text-sm font-body">
                  <span className="text-white/50">
                    Subtotal ({cart.reduce((s, i) => s + i.quantity, 0)} items)
                  </span>
                  <span className="font-display font-bold">${total.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-sm font-body">
                  <span className="text-white/50">Shipping</span>
                  <span
                    className={`font-display font-bold ${shipping === 0 ? '' : ''}`}
                    style={{ color: shipping === 0 ? '#00d4ff' : '#fff' }}
                  >
                    {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                {shipping === 0 && (
                  <p className="text-xs text-primary font-body">
                    🎉 You qualify for free shipping!
                  </p>
                )}
                {shipping > 0 && (
                  <p className="text-xs text-white/30 font-body">
                    Add ${(50 - total).toFixed(2)} more for free shipping
                  </p>
                )}
                <div className="flex items-center justify-between text-sm font-body">
                  <span className="text-white/50">Tax (8%)</span>
                  <span className="font-display font-bold">${tax.toFixed(2)}</span>
                </div>
                <div
                  className="border-t border-white/8 pt-3 flex items-center justify-between"
                >
                  <span className="font-display font-bold text-base">Total</span>
                  <span
                    className="font-display font-black text-2xl"
                    style={{ color: '#00d4ff' }}
                  >
                    ${orderTotal.toFixed(2)}
                  </span>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02, boxShadow: '0 0 25px rgba(0,212,255,0.4)' }}
                whileTap={{ scale: 0.98 }}
                onClick={handleCheckout}
                className="w-full btn-primary py-4 flex items-center justify-center gap-2 text-sm"
              >
                Proceed to Checkout
                <ArrowRight size={16} />
              </motion.button>

              <p className="text-center text-xs text-white/25 mt-4 font-body">
                Secure checkout powered by Stripe
              </p>

              {/* Accepted payments */}
              <div className="flex items-center justify-center gap-3 mt-4">
                {['💳', '🏦', '📱'].map((icon) => (
                  <span
                    key={icon}
                    className="text-lg px-2 py-1 rounded"
                    style={{ background: 'rgba(255,255,255,0.04)' }}
                  >
                    {icon}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
