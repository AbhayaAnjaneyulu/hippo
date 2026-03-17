import React, { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, SlidersHorizontal, X, ShoppingCart, Heart } from 'lucide-react'
import axios from 'axios'
import useStore from '../store/useStore'
import toast from 'react-hot-toast'

const PLACEHOLDER_PRODUCTS = [
  { _id: '1', name: 'Urban Shadow Tee', price: 49, originalPrice: 69, rating: 4.8, category: 'graphic', colors: [{ name: 'Black', hex: '#1a1a1a' }, { name: 'Cyan', hex: '#00d4ff' }], sizes: ['XS','S','M','L','XL','XXL'], isFeatured: true, isNew: true, stock: 50, reviews: [] },
  { _id: '2', name: 'Neon Pulse Tee', price: 59, originalPrice: 79, rating: 4.9, category: 'graphic', colors: [{ name: 'Cyan', hex: '#00d4ff' }, { name: 'Black', hex: '#111' }], sizes: ['S','M','L','XL'], isFeatured: true, isNew: false, stock: 30, reviews: [] },
  { _id: '3', name: 'Violet Storm Tee', price: 55, originalPrice: 75, rating: 4.7, category: 'minimal', colors: [{ name: 'Purple', hex: '#a855f7' }], sizes: ['S','M','L','XL'], isFeatured: true, isNew: false, stock: 25, reviews: [] },
  { _id: '4', name: 'Arctic White Tee', price: 45, originalPrice: 65, rating: 4.6, category: 'minimal', colors: [{ name: 'White', hex: '#f0f0f0' }], sizes: ['S','M','L','XL'], isFeatured: true, isNew: true, stock: 40, reviews: [] },
  { _id: '5', name: 'Ember Red Tee', price: 52, originalPrice: 72, rating: 4.5, category: 'graphic', colors: [{ name: 'Red', hex: '#ef4444' }], sizes: ['S','M','L','XL','XXL'], isFeatured: false, isNew: false, stock: 20, reviews: [] },
  { _id: '6', name: 'Forest Ghost Tee', price: 48, originalPrice: 68, rating: 4.4, category: 'minimal', colors: [{ name: 'Green', hex: '#22c55e' }], sizes: ['XS','S','M','L'], isFeatured: false, isNew: true, stock: 15, reviews: [] },
  { _id: '7', name: 'Desert Sand Tee', price: 42, originalPrice: 62, rating: 4.3, category: 'basic', colors: [{ name: 'Beige', hex: '#d4b896' }], sizes: ['S','M','L','XL'], isFeatured: false, isNew: false, stock: 60, reviews: [] },
  { _id: '8', name: 'Midnight Blue Tee', price: 56, originalPrice: 76, rating: 4.7, category: 'graphic', colors: [{ name: 'Navy', hex: '#1e3a8a' }, { name: 'Cyan', hex: '#00d4ff' }], sizes: ['S','M','L','XL','XXL'], isFeatured: false, isNew: true, stock: 35, reviews: [] },
]

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
const COLORS = [
  { name: 'Black', hex: '#1a1a1a' },
  { name: 'Cyan', hex: '#00d4ff' },
  { name: 'Purple', hex: '#a855f7' },
  { name: 'White', hex: '#f0f0f0' },
  { name: 'Red', hex: '#ef4444' },
  { name: 'Green', hex: '#22c55e' },
  { name: 'Beige', hex: '#d4b896' },
  { name: 'Navy', hex: '#1e3a8a' },
]

function ProductCard({ product }) {
  const ref = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const { addToCart, addToWishlist, isWishlisted } = useStore()
  const wishlisted = isWishlisted(product._id)

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14
    const y = -((e.clientY - rect.top) / rect.height - 0.5) * 14
    setTilt({ x, y })
  }

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 })

  const handleAddToCart = (e) => {
    e.preventDefault()
    addToCart(product, product.sizes?.[2] || 'M', product.colors?.[0]?.hex || '#000')
    toast.success(`${product.name} added to cart!`)
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    addToWishlist(product)
    toast.success(wishlisted ? 'Removed from wishlist' : 'Added to wishlist!')
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(800px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
        transition: 'transform 0.12s ease',
        background: '#111',
        border: '1px solid rgba(255,255,255,0.06)',
      }}
      className="rounded-2xl overflow-hidden group"
    >
      <Link to={`/products/${product._id}`}>
        {/* Image */}
        <div
          className="relative h-56 flex items-center justify-center overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${product.colors?.[0]?.hex || '#111'}22, ${product.colors?.[0]?.hex || '#111'}08)`,
          }}
        >
          <div
            className="text-7xl transition-transform duration-500 group-hover:scale-110"
            style={{
              filter: `drop-shadow(0 0 20px ${product.colors?.[0]?.hex || '#00d4ff'})`,
            }}
          >
            👕
          </div>

          {product.isNew && (
            <span
              className="absolute top-2 left-2 px-2 py-0.5 rounded text-xs font-bold font-display"
              style={{ background: '#00d4ff', color: '#050505' }}
            >
              NEW
            </span>
          )}

          {/* Wishlist */}
          <button
            onClick={handleWishlist}
            className="absolute top-2 right-2 w-8 h-8 rounded-full glass flex items-center justify-center transition-all duration-300 hover:scale-110"
          >
            <Heart
              size={14}
              className={wishlisted ? 'fill-secondary text-secondary' : 'text-white/50'}
            />
          </button>

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end pb-4 justify-center">
            <span className="font-display text-xs font-bold tracking-widest uppercase text-white">
              Quick View
            </span>
          </div>
        </div>
      </Link>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-center gap-1 mb-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={10}
              className={
                i < Math.floor(product.rating || 4)
                  ? 'text-yellow-400 fill-yellow-400'
                  : 'text-white/20'
              }
            />
          ))}
          <span className="text-white/30 text-xs ml-1 font-body">
            {product.rating?.toFixed(1)}
          </span>
        </div>

        <Link to={`/products/${product._id}`}>
          <h3 className="font-display font-bold text-sm mb-2 hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Colors */}
        <div className="flex items-center gap-1 mb-2">
          {(product.colors || []).slice(0, 4).map((c, i) => (
            <span
              key={i}
              className="w-3.5 h-3.5 rounded-full border border-white/20"
              style={{ background: c.hex }}
              title={c.name}
            />
          ))}
          {(product.colors || []).length > 4 && (
            <span className="text-white/30 text-xs font-body">
              +{product.colors.length - 4}
            </span>
          )}
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mb-3">
          <span className="font-display font-black text-lg" style={{ color: '#00d4ff' }}>
            ${product.price}
          </span>
          {product.originalPrice && (
            <span className="text-sm line-through text-white/30 font-body">
              ${product.originalPrice}
            </span>
          )}
          {product.originalPrice && (
            <span
              className="text-xs font-bold font-display px-1.5 py-0.5 rounded"
              style={{ background: 'rgba(0,212,255,0.15)', color: '#00d4ff' }}
            >
              {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
            </span>
          )}
        </div>

        <button
          onClick={handleAddToCart}
          className="w-full py-2 rounded-lg font-display font-bold text-xs tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 border border-white/10 hover:border-primary hover:text-primary text-white/60"
        >
          <ShoppingCart size={12} />
          Add to Cart
        </button>
      </div>
    </motion.div>
  )
}

export default function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [filterOpen, setFilterOpen] = useState(false)
  const { selectedFilters, setFilter, resetFilters } = useStore()

  useEffect(() => {
    setLoading(true)
    axios
      .get('/api/products')
      .then((res) => {
        setProducts(res.data.products || res.data || [])
      })
      .catch(() => {
        setProducts(PLACEHOLDER_PRODUCTS)
      })
      .finally(() => setLoading(false))
  }, [])

  const filtered = products.filter((p) => {
    if (selectedFilters.color && !p.colors?.some((c) => c.hex === selectedFilters.color))
      return false
    if (selectedFilters.size && !p.sizes?.includes(selectedFilters.size)) return false
    if (p.price < selectedFilters.minPrice || p.price > selectedFilters.maxPrice) return false
    return true
  })

  const sorted = [...filtered].sort((a, b) => {
    if (selectedFilters.sort === 'price-asc') return a.price - b.price
    if (selectedFilters.sort === 'price-desc') return b.price - a.price
    if (selectedFilters.sort === 'rating') return b.rating - a.rating
    return 0
  })

  return (
    <div className="min-h-screen pt-24 pb-16 px-6" style={{ background: '#050505' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span
            className="font-display text-xs font-bold tracking-[0.3em] uppercase mb-2 block"
            style={{ color: '#00d4ff' }}
          >
            All Styles
          </span>
          <div className="flex items-end justify-between flex-wrap gap-4">
            <h1 className="font-display font-black text-5xl md:text-6xl">Products</h1>
            <div className="flex items-center gap-3">
              <span className="text-white/40 text-sm font-body">
                {sorted.length} items
              </span>
              <button
                onClick={() => setFilterOpen((v) => !v)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg glass font-display text-sm font-semibold hover:border-primary transition border border-white/10"
              >
                <SlidersHorizontal size={15} />
                Filters
              </button>
              <select
                value={selectedFilters.sort}
                onChange={(e) => setFilter('sort', e.target.value)}
                className="px-4 py-2 rounded-lg glass font-display text-sm font-semibold border border-white/10 cursor-pointer"
              >
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </motion.div>

        <div className="flex gap-8">
          {/* Sidebar */}
          <AnimatePresence>
            {filterOpen && (
              <motion.aside
                initial={{ opacity: 0, x: -20, width: 0 }}
                animate={{ opacity: 1, x: 0, width: 260 }}
                exit={{ opacity: 0, x: -20, width: 0 }}
                transition={{ duration: 0.3 }}
                className="flex-shrink-0 overflow-hidden"
                style={{ width: 260 }}
              >
                <div
                  className="rounded-2xl p-6 border border-white/5 sticky top-24"
                  style={{ background: '#111' }}
                >
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-display font-bold text-base">Filters</h2>
                    <button
                      onClick={resetFilters}
                      className="text-xs text-white/40 hover:text-primary font-display transition"
                    >
                      Reset all
                    </button>
                  </div>

                  {/* Color */}
                  <div className="mb-6">
                    <h3 className="font-display font-semibold text-xs tracking-widest uppercase text-white/50 mb-3">
                      Color
                    </h3>
                    <div className="grid grid-cols-4 gap-2">
                      {COLORS.map((c) => (
                        <button
                          key={c.hex}
                          onClick={() =>
                            setFilter(
                              'color',
                              selectedFilters.color === c.hex ? '' : c.hex
                            )
                          }
                          className="relative flex flex-col items-center gap-1"
                          title={c.name}
                        >
                          <span
                            className="w-8 h-8 rounded-full border-2 transition-all duration-200"
                            style={{
                              background: c.hex,
                              borderColor:
                                selectedFilters.color === c.hex
                                  ? '#00d4ff'
                                  : 'rgba(255,255,255,0.15)',
                              boxShadow:
                                selectedFilters.color === c.hex
                                  ? '0 0 8px rgba(0,212,255,0.6)'
                                  : 'none',
                            }}
                          />
                          <span className="text-white/40 text-xs font-body leading-none">
                            {c.name.slice(0, 3)}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Size */}
                  <div className="mb-6">
                    <h3 className="font-display font-semibold text-xs tracking-widest uppercase text-white/50 mb-3">
                      Size
                    </h3>
                    <div className="grid grid-cols-3 gap-2">
                      {SIZES.map((s) => (
                        <button
                          key={s}
                          onClick={() =>
                            setFilter('size', selectedFilters.size === s ? '' : s)
                          }
                          className="py-1.5 rounded text-xs font-display font-bold transition-all duration-200 border"
                          style={{
                            borderColor:
                              selectedFilters.size === s
                                ? '#00d4ff'
                                : 'rgba(255,255,255,0.1)',
                            color:
                              selectedFilters.size === s ? '#00d4ff' : 'rgba(255,255,255,0.5)',
                            background:
                              selectedFilters.size === s
                                ? 'rgba(0,212,255,0.1)'
                                : 'transparent',
                          }}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price */}
                  <div>
                    <h3 className="font-display font-semibold text-xs tracking-widest uppercase text-white/50 mb-3">
                      Price Range
                    </h3>
                    <div className="flex items-center justify-between text-sm font-display mb-2">
                      <span className="text-white/50">${selectedFilters.minPrice}</span>
                      <span className="text-white/50">${selectedFilters.maxPrice}</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="200"
                      value={selectedFilters.maxPrice}
                      onChange={(e) => setFilter('maxPrice', Number(e.target.value))}
                      className="w-full accent-primary"
                    />
                  </div>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Grid */}
          <div className="flex-1">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className="rounded-2xl h-72 shimmer"
                  />
                ))}
              </div>
            ) : sorted.length === 0 ? (
              <div className="text-center py-24 text-white/30">
                <p className="font-display text-xl font-bold mb-2">No products found</p>
                <p className="font-body text-sm">Try adjusting your filters</p>
                <button
                  onClick={resetFilters}
                  className="btn-primary mt-6 text-sm"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
              >
                <AnimatePresence>
                  {sorted.map((product) => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
