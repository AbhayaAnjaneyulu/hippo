import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Minus, Plus, ShoppingBag, Trash2, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import useStore from '../store/useStore'

export default function CartDrawer() {
  const { isCartOpen, setCartOpen, cart, removeFromCart, updateQuantity, cartTotal } =
    useStore()

  const total = cartTotal()

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-black/70"
            style={{ backdropFilter: 'blur(4px)' }}
            onClick={() => setCartOpen(false)}
          />

          {/* Drawer */}
          <motion.div
            key="drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-full max-w-md z-[70] flex flex-col"
            style={{ background: '#0a0a0a', borderLeft: '1px solid rgba(255,255,255,0.07)' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
              <div className="flex items-center gap-3">
                <ShoppingBag size={20} className="text-primary" />
                <h2 className="font-display font-bold text-lg tracking-wide">
                  Your Cart
                </h2>
                {cart.length > 0 && (
                  <span
                    className="px-2 py-0.5 rounded-full text-xs font-bold font-display"
                    style={{ background: '#00d4ff22', color: '#00d4ff' }}
                  >
                    {cart.reduce((s, i) => s + i.quantity, 0)}
                  </span>
                )}
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="p-2 rounded-lg hover:bg-white/5 text-white/50 hover:text-white transition"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              <AnimatePresence initial={false}>
                {cart.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center justify-center h-64 text-white/30"
                  >
                    <ShoppingBag size={48} className="mb-4 opacity-30" />
                    <p className="font-display text-lg font-semibold">Cart is empty</p>
                    <p className="text-sm mt-2">Add some fire pieces!</p>
                    <button
                      onClick={() => setCartOpen(false)}
                      className="mt-6 btn-primary text-sm"
                    >
                      Shop Now
                    </button>
                  </motion.div>
                ) : (
                  cart.map((item) => (
                    <motion.div
                      key={item.key}
                      layout
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 30, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="flex gap-4 p-4 rounded-xl border border-white/5"
                      style={{ background: '#111' }}
                    >
                      {/* Color swatch as image placeholder */}
                      <div
                        className="w-16 h-16 rounded-lg flex-shrink-0 flex items-center justify-center text-2xl"
                        style={{
                          background: item.selectedColor
                            ? `${item.selectedColor}33`
                            : '#222',
                          border: `1px solid ${item.selectedColor || '#333'}44`,
                        }}
                      >
                        👕
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="font-display font-semibold text-sm truncate">
                          {item.product.name}
                        </h3>
                        <div className="flex items-center gap-2 mt-1">
                          {item.selectedSize && (
                            <span className="text-xs text-white/40 font-body">
                              Size: {item.selectedSize}
                            </span>
                          )}
                          {item.selectedColor && (
                            <span
                              className="w-3 h-3 rounded-full inline-block border border-white/20"
                              style={{ background: item.selectedColor }}
                            />
                          )}
                        </div>
                        <p
                          className="font-display font-bold text-sm mt-1"
                          style={{ color: '#00d4ff' }}
                        >
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </p>

                        {/* Quantity Controls */}
                        <div className="flex items-center gap-3 mt-2">
                          <button
                            onClick={() => updateQuantity(item.key, item.quantity - 1)}
                            className="w-6 h-6 rounded flex items-center justify-center border border-white/10 hover:border-primary hover:text-primary transition text-white/60"
                          >
                            <Minus size={10} />
                          </button>
                          <span className="font-display font-bold text-sm w-4 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.key, item.quantity + 1)}
                            className="w-6 h-6 rounded flex items-center justify-center border border-white/10 hover:border-primary hover:text-primary transition text-white/60"
                          >
                            <Plus size={10} />
                          </button>

                          <button
                            onClick={() => removeFromCart(item.key)}
                            className="ml-auto text-white/30 hover:text-red-400 transition"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="px-6 py-5 border-t border-white/5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white/50 text-sm font-body">Subtotal</span>
                  <span className="font-display font-bold text-lg">${total.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-white/30 text-xs font-body">Shipping calculated at checkout</span>
                </div>
                <div className="flex gap-3">
                  <Link
                    to="/cart"
                    onClick={() => setCartOpen(false)}
                    className="flex-1 btn-secondary text-center text-sm py-3"
                  >
                    View Cart
                  </Link>
                  <Link
                    to="/cart"
                    onClick={() => setCartOpen(false)}
                    className="flex-1 btn-primary text-center text-sm py-3 flex items-center justify-center gap-2"
                  >
                    Checkout <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
