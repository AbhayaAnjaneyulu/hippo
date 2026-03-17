import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Star, ShoppingCart, Heart, ArrowLeft, Check, Zap } from 'lucide-react'
import axios from 'axios'
import ProductViewer from '../three/ProductViewer'
import useStore from '../store/useStore'
import toast from 'react-hot-toast'

const PLACEHOLDER_PRODUCTS = {
  '1': { _id: '1', name: 'Urban Shadow Tee', price: 49, originalPrice: 69, rating: 4.8, description: 'A sleek, minimalist tee inspired by the urban underground. Cut from 100% organic cotton with a slightly oversized fit. Perfect for layering or wearing solo. This is not just a shirt — it\'s a statement.', category: 'graphic', colors: [{ name: 'Black', hex: '#1a1a1a' }, { name: 'Cyan', hex: '#00d4ff' }], sizes: ['XS','S','M','L','XL','XXL'], isFeatured: true, isNew: true, stock: 50, reviews: [{ user: 'Alex K.', rating: 5, text: 'Incredible quality. The fit is perfect and the material is super soft.' }, { user: 'Jordan M.', rating: 5, text: 'Best tee I have ever worn. Worth every penny.' }] },
  '2': { _id: '2', name: 'Neon Pulse Tee', price: 59, originalPrice: 79, rating: 4.9, description: 'Pulse with the energy of neon. This tee features a striking cyan design that glows under UV light. Made from premium Pima cotton for unmatched softness. Stand out from the crowd.', category: 'graphic', colors: [{ name: 'Cyan', hex: '#00d4ff' }, { name: 'Black', hex: '#111' }], sizes: ['S','M','L','XL'], isFeatured: true, isNew: false, stock: 30, reviews: [{ user: 'Sam P.', rating: 5, text: 'This tee is absolutely fire. Gets compliments everywhere.' }] },
  '3': { _id: '3', name: 'Violet Storm Tee', price: 55, originalPrice: 75, rating: 4.7, description: 'Channel the storm with this deep violet masterpiece. The color shifts subtly in different lighting, creating an almost mystical effect. Premium 220gsm cotton construction.', category: 'minimal', colors: [{ name: 'Purple', hex: '#a855f7' }], sizes: ['S','M','L','XL'], isFeatured: true, isNew: false, stock: 25, reviews: [] },
  '4': { _id: '4', name: 'Arctic White Tee', price: 45, originalPrice: 65, rating: 4.6, description: 'Clean, crisp, and cold as ice. The Arctic White Tee is your blank canvas — pure, untouched, and effortlessly cool. Heavyweight 240gsm organic cotton that holds its shape.', category: 'minimal', colors: [{ name: 'White', hex: '#f0f0f0' }], sizes: ['S','M','L','XL'], isFeatured: true, isNew: true, stock: 40, reviews: [] },
  '5': { _id: '5', name: 'Ember Red Tee', price: 52, originalPrice: 72, rating: 4.5, description: 'Feel the heat. The Ember Red Tee is a blazing statement piece that demands attention. Deep red tones with a slight vintage wash give it character.', category: 'graphic', colors: [{ name: 'Red', hex: '#ef4444' }], sizes: ['S','M','L','XL','XXL'], isFeatured: false, isNew: false, stock: 20, reviews: [] },
  '6': { _id: '6', name: 'Forest Ghost Tee', price: 48, originalPrice: 68, rating: 4.4, description: 'Disappear into the forest. This deep green tee has a washed-out, ghostly quality that makes every wear unique. Made with eco-dye process for reduced environmental impact.', category: 'minimal', colors: [{ name: 'Green', hex: '#22c55e' }], sizes: ['XS','S','M','L'], isFeatured: false, isNew: true, stock: 15, reviews: [] },
  '7': { _id: '7', name: 'Desert Sand Tee', price: 42, originalPrice: 62, rating: 4.3, description: 'The Desert Sand Tee brings warm, earthy tones to your wardrobe. Lightweight and breathable — made for long days and hotter climates. The subtle texture adds depth.', category: 'basic', colors: [{ name: 'Beige', hex: '#d4b896' }], sizes: ['S','M','L','XL'], isFeatured: false, isNew: false, stock: 60, reviews: [] },
  '8': { _id: '8', name: 'Midnight Blue Tee', price: 56, originalPrice: 76, rating: 4.7, description: 'Deep as the night sky, rich as the deep ocean. The Midnight Blue Tee has a subtle sheen that makes it stand out in any lighting. Our most versatile piece yet.', category: 'graphic', colors: [{ name: 'Navy', hex: '#1e3a8a' }, { name: 'Cyan', hex: '#00d4ff' }], sizes: ['S','M','L','XL','XXL'], isFeatured: false, isNew: true, stock: 35, reviews: [] },
}

const ALL_PRODUCTS = Object.values(PLACEHOLDER_PRODUCTS)

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [wishlisted, setWishlisted] = useState(false)

  const { addToCart, addToWishlist, isWishlisted } = useStore()

  useEffect(() => {
    setLoading(true)
    axios
      .get(`/api/products/${id}`)
      .then((res) => {
        const p = res.data.product || res.data
        setProduct(p)
        setSelectedColor(p.colors?.[0] || null)
        setLoading(false)
      })
      .catch(() => {
        const p = PLACEHOLDER_PRODUCTS[id] || ALL_PRODUCTS[0]
        setProduct(p)
        setSelectedColor(p.colors?.[0] || null)
        setLoading(false)
      })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [id])

  useEffect(() => {
    if (product) setWishlisted(isWishlisted(product._id))
  }, [product, isWishlisted])

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error('Please select a size!')
      return
    }
    for (let i = 0; i < quantity; i++) {
      addToCart(product, selectedSize, selectedColor?.hex || '#000')
    }
    toast.success(`${product.name} × ${quantity} added to cart!`)
  }

  const handleWishlist = () => {
    addToWishlist(product)
    setWishlisted(!wishlisted)
    toast.success(wishlisted ? 'Removed from wishlist' : 'Added to wishlist!')
  }

  const relatedProducts = ALL_PRODUCTS.filter((p) => p._id !== id).slice(0, 4)

  if (loading) {
    return (
      <div className="min-h-screen pt-24 pb-16 px-6" style={{ background: '#050505' }}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          <div className="h-96 rounded-2xl shimmer" />
          <div className="space-y-4">
            <div className="h-8 rounded shimmer w-1/3" />
            <div className="h-12 rounded shimmer" />
            <div className="h-6 rounded shimmer w-1/4" />
            <div className="h-32 rounded shimmer" />
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="font-display text-xl font-bold text-white/40 mb-4">Product not found</p>
          <Link to="/products" className="btn-primary">Back to Products</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-20 pb-16" style={{ background: '#050505' }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 py-6 text-white/40 text-sm font-body"
        >
          <Link to="/" className="hover:text-white transition">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-white transition">Products</Link>
          <span>/</span>
          <span className="text-white">{product.name}</span>
        </motion.div>

        {/* Main Grid */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          {/* ── 3D Viewer ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div
              className="relative rounded-3xl overflow-hidden"
              style={{
                height: 480,
                background: `linear-gradient(135deg, ${selectedColor?.hex || '#00d4ff'}15, rgba(168,85,247,0.08))`,
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <ProductViewer color={selectedColor?.hex || '#00d4ff'} />
              <div className="absolute bottom-4 left-0 right-0 text-center">
                <span className="font-display text-xs text-white/30 tracking-widest">
                  Drag to rotate • Scroll to zoom
                </span>
              </div>
            </div>

            {/* Thumbnail colors */}
            <div className="flex items-center gap-3 mt-4 justify-center">
              {product.colors?.map((c, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedColor(c)}
                  className="w-10 h-10 rounded-lg border-2 transition-all duration-200"
                  style={{
                    background: c.hex,
                    borderColor:
                      selectedColor?.hex === c.hex ? '#00d4ff' : 'rgba(255,255,255,0.15)',
                    boxShadow:
                      selectedColor?.hex === c.hex
                        ? `0 0 12px ${c.hex}80`
                        : 'none',
                  }}
                  title={c.name}
                />
              ))}
            </div>
          </motion.div>

          {/* ── Product Info ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col"
          >
            {/* Badges */}
            <div className="flex items-center gap-2 mb-4">
              {product.isNew && (
                <span
                  className="px-3 py-1 rounded-full text-xs font-bold font-display"
                  style={{ background: 'rgba(0,212,255,0.15)', color: '#00d4ff', border: '1px solid rgba(0,212,255,0.3)' }}
                >
                  New Arrival
                </span>
              )}
              {product.isFeatured && (
                <span
                  className="px-3 py-1 rounded-full text-xs font-bold font-display"
                  style={{ background: 'rgba(168,85,247,0.15)', color: '#a855f7', border: '1px solid rgba(168,85,247,0.3)' }}
                >
                  Featured
                </span>
              )}
              {product.stock <= 10 && (
                <span
                  className="px-3 py-1 rounded-full text-xs font-bold font-display"
                  style={{ background: 'rgba(239,68,68,0.15)', color: '#ef4444', border: '1px solid rgba(239,68,68,0.3)' }}
                >
                  Low Stock
                </span>
              )}
            </div>

            <h1 className="font-display font-black text-4xl md:text-5xl mb-3 leading-tight">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={
                      i < Math.floor(product.rating || 4)
                        ? 'text-yellow-400 fill-yellow-400'
                        : 'text-white/20'
                    }
                  />
                ))}
              </div>
              <span className="font-display font-bold text-sm" style={{ color: '#00d4ff' }}>
                {product.rating?.toFixed(1)}
              </span>
              <span className="text-white/30 text-sm font-body">
                ({product.reviews?.length || 0} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span
                className="font-display font-black text-4xl"
                style={{ color: '#00d4ff' }}
              >
                ${product.price}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-xl line-through text-white/30 font-body">
                    ${product.originalPrice}
                  </span>
                  <span
                    className="px-2 py-1 rounded text-sm font-bold font-display"
                    style={{ background: 'rgba(0,212,255,0.1)', color: '#00d4ff' }}
                  >
                    Save ${product.originalPrice - product.price}
                  </span>
                </>
              )}
            </div>

            {/* Description */}
            <p className="text-white/55 font-body text-base leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Color Selector */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display font-bold text-sm tracking-wider uppercase text-white/70">
                  Color
                </h3>
                <span className="font-body text-sm text-white/50">
                  {selectedColor?.name || 'Select color'}
                </span>
              </div>
              <div className="flex items-center gap-3">
                {product.colors?.map((c, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedColor(c)}
                    className="relative w-10 h-10 rounded-xl border-2 transition-all duration-200"
                    style={{
                      background: c.hex,
                      borderColor:
                        selectedColor?.hex === c.hex ? '#00d4ff' : 'rgba(255,255,255,0.15)',
                      boxShadow:
                        selectedColor?.hex === c.hex ? `0 0 15px ${c.hex}80` : 'none',
                    }}
                    title={c.name}
                  >
                    {selectedColor?.hex === c.hex && (
                      <Check
                        size={14}
                        className="absolute inset-0 m-auto"
                        style={{ color: c.hex === '#f0f0f0' ? '#000' : '#fff' }}
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display font-bold text-sm tracking-wider uppercase text-white/70">
                  Size
                </h3>
                <button className="font-body text-sm text-primary hover:underline">
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {(product.sizes || []).map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className="px-4 py-2 rounded-lg font-display font-bold text-sm transition-all duration-200 border"
                    style={{
                      borderColor:
                        selectedSize === size ? '#00d4ff' : 'rgba(255,255,255,0.12)',
                      color: selectedSize === size ? '#00d4ff' : 'rgba(255,255,255,0.55)',
                      background:
                        selectedSize === size ? 'rgba(0,212,255,0.1)' : 'transparent',
                      boxShadow:
                        selectedSize === size ? '0 0 12px rgba(0,212,255,0.2)' : 'none',
                    }}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity + CTA */}
            <div className="flex items-center gap-4 mb-6">
              <div
                className="flex items-center border rounded-lg border-white/10"
                style={{ background: '#111' }}
              >
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-3 text-white/50 hover:text-white transition text-lg font-bold"
                >
                  −
                </button>
                <span className="px-4 font-display font-bold text-base w-10 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-3 text-white/50 hover:text-white transition text-lg font-bold"
                >
                  +
                </button>
              </div>

              <motion.button
                whileHover={{ scale: 1.02, boxShadow: '0 0 25px rgba(0,212,255,0.4)' }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                className="flex-1 btn-primary flex items-center justify-center gap-2 py-4"
              >
                <ShoppingCart size={18} />
                Add to Cart
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleWishlist}
                className="p-4 rounded-lg border border-white/10 hover:border-secondary transition"
              >
                <Heart
                  size={20}
                  className={wishlisted ? 'fill-secondary text-secondary' : 'text-white/50'}
                />
              </motion.button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-3 pt-6 border-t border-white/5">
              {[
                { icon: '🚚', label: 'Free Shipping', sub: 'Orders over $50' },
                { icon: '↩️', label: 'Free Returns', sub: '30-day policy' },
                { icon: '🔒', label: 'Secure Payment', sub: '256-bit SSL' },
              ].map((item) => (
                <div key={item.label} className="text-center p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.02)' }}>
                  <div className="text-xl mb-1">{item.icon}</div>
                  <div className="font-display font-bold text-xs text-white/70">{item.label}</div>
                  <div className="font-body text-xs text-white/30 mt-0.5">{item.sub}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── Reviews ── */}
        {product.reviews?.length > 0 && (
          <section className="mb-20">
            <h2 className="font-display font-black text-3xl mb-8">
              Reviews
              <span
                className="ml-3 text-xl font-bold"
                style={{ color: '#00d4ff' }}
              >
                ({product.reviews.length})
              </span>
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {product.reviews.map((review, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-5 rounded-2xl border border-white/5"
                  style={{ background: '#111' }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center font-display font-bold text-sm"
                      style={{ background: 'rgba(0,212,255,0.2)', color: '#00d4ff' }}
                    >
                      {review.user?.[0] || 'A'}
                    </div>
                    <div>
                      <p className="font-display font-bold text-sm">{review.user || 'Customer'}</p>
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, j) => (
                          <Star
                            key={j}
                            size={10}
                            className={j < (review.rating || 5) ? 'text-yellow-400 fill-yellow-400' : 'text-white/20'}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="font-body text-white/60 text-sm leading-relaxed">
                    {review.text || review.comment}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* ── Related Products ── */}
        <section>
          <h2 className="font-display font-black text-3xl mb-8">You Might Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {relatedProducts.map((p, i) => (
              <motion.div
                key={p._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Link to={`/products/${p._id}`}>
                  <div
                    className="rounded-xl overflow-hidden group cursor-pointer hover:-translate-y-2 transition-all duration-300 border border-white/5"
                    style={{ background: '#111' }}
                  >
                    <div
                      className="h-40 flex items-center justify-center text-5xl"
                      style={{
                        background: `${p.colors?.[0]?.hex || '#111'}15`,
                      }}
                    >
                      <span style={{ filter: `drop-shadow(0 0 10px ${p.colors?.[0]?.hex || '#00d4ff'})` }}>
                        👕
                      </span>
                    </div>
                    <div className="p-3">
                      <p className="font-display font-bold text-sm truncate">{p.name}</p>
                      <p className="font-display font-black text-base mt-1" style={{ color: '#00d4ff' }}>
                        ${p.price}
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
