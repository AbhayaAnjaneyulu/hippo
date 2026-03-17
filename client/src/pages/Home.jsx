import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { gsap } from 'gsap'
import { ArrowRight, Star, Zap, Shield, Truck } from 'lucide-react'
import HeroScene from '../three/HeroScene'
import axios from 'axios'
import useStore from '../store/useStore'
import toast from 'react-hot-toast'

// ─── Marquee Strip ───────────────────────────────────────────────────────────
function MarqueeStrip() {
  const text = 'HIPPO • PREMIUM TEES • WEAR THE WILD • BORN WILD • '
  const repeated = text.repeat(6)
  return (
    <div
      className="w-full overflow-hidden py-3 border-y border-white/5"
      style={{ background: 'rgba(0,212,255,0.04)' }}
    >
      <div className="marquee-track">
        <span
          className="font-display font-bold text-sm tracking-[0.3em] uppercase mr-0"
          style={{ color: 'rgba(0,212,255,0.6)' }}
        >
          {repeated}
        </span>
        <span
          className="font-display font-bold text-sm tracking-[0.3em] uppercase"
          style={{ color: 'rgba(0,212,255,0.6)' }}
        >
          {repeated}
        </span>
      </div>
    </div>
  )
}

// ─── Product Card ─────────────────────────────────────────────────────────────
function ProductCard({ product, index }) {
  const ref = useRef(null)
  const { addToCart } = useStore()
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 16
    const y = -((e.clientY - rect.top) / rect.height - 0.5) * 16
    setTilt({ x, y })
  }

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 })

  const handleAdd = () => {
    addToCart(product, product.sizes?.[2] || 'M', product.colors?.[0]?.hex || '#000')
    toast.success(`${product.name} added to cart!`)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: index * 0.1 }}
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(800px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
        transition: 'transform 0.15s ease',
        background: '#111',
        border: '1px solid rgba(255,255,255,0.06)',
      }}
      className="rounded-2xl overflow-hidden group cursor-pointer"
    >
      <Link to={`/products/${product._id}`}>
        {/* Image / Color Area */}
        <div
          className="relative h-64 flex items-center justify-center overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${product.colors?.[0]?.hex || '#111'}22, ${product.colors?.[0]?.hex || '#111'}11)`,
          }}
        >
          <div
            className="text-8xl transition-transform duration-500 group-hover:scale-110"
            style={{
              filter: `drop-shadow(0 0 20px ${product.colors?.[0]?.hex || '#00d4ff'})`,
            }}
          >
            👕
          </div>
          {product.isNew && (
            <span
              className="absolute top-3 left-3 px-2 py-1 rounded text-xs font-bold font-display tracking-wider"
              style={{ background: '#00d4ff', color: '#050505' }}
            >
              NEW
            </span>
          )}
          {product.isFeatured && (
            <span
              className="absolute top-3 right-3 px-2 py-1 rounded text-xs font-bold font-display tracking-wider"
              style={{ background: 'rgba(168,85,247,0.9)', color: '#fff' }}
            >
              HOT
            </span>
          )}
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <span className="font-display font-bold text-sm tracking-widest uppercase text-white border border-white/30 px-4 py-2 rounded">
              View Details
            </span>
          </div>
        </div>
      </Link>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-center gap-1 mb-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={11}
              className={i < Math.floor(product.rating || 4.5) ? 'text-yellow-400 fill-yellow-400' : 'text-white/20'}
            />
          ))}
          <span className="text-white/40 text-xs ml-1 font-body">
            ({product.reviews?.length || 0})
          </span>
        </div>
        <h3 className="font-display font-bold text-base mb-1">{product.name}</h3>
        <div className="flex items-center gap-2 mb-3">
          <span className="font-display font-black text-xl" style={{ color: '#00d4ff' }}>
            ${product.price}
          </span>
          {product.originalPrice && (
            <span className="font-body text-sm line-through text-white/30">
              ${product.originalPrice}
            </span>
          )}
        </div>
        {/* Color dots */}
        <div className="flex items-center gap-1.5 mb-4">
          {(product.colors || []).slice(0, 5).map((c, i) => (
            <span
              key={i}
              className="w-4 h-4 rounded-full border border-white/20"
              style={{ background: c.hex }}
              title={c.name}
            />
          ))}
        </div>
        <button
          onClick={handleAdd}
          className="w-full btn-primary py-2.5 text-xs"
        >
          Add to Cart
        </button>
      </div>
    </motion.div>
  )
}

// ─── Stat Counter ─────────────────────────────────────────────────────────────
function StatItem({ value, label, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    let start = 0
    const end = parseInt(value)
    const duration = 2000
    const step = Math.ceil(end / (duration / 16))
    const timer = setInterval(() => {
      start += step
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(start)
      }
    }, 16)
    return () => clearInterval(timer)
  }, [inView, value])

  return (
    <div ref={ref} className="text-center">
      <div
        className="font-display font-black text-5xl mb-2"
        style={{ color: '#00d4ff' }}
      >
        {count.toLocaleString()}{suffix}
      </div>
      <div className="font-body text-white/50 text-sm tracking-wide">{label}</div>
    </div>
  )
}

// ─── Feature Card ─────────────────────────────────────────────────────────────
function FeatureCard({ icon: Icon, title, desc, color, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -6 }}
      className="p-6 rounded-2xl border border-white/5 group"
      style={{ background: '#111' }}
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
        style={{ background: `${color}22`, border: `1px solid ${color}44` }}
      >
        <Icon size={22} style={{ color }} />
      </div>
      <h3 className="font-display font-bold text-lg mb-2">{title}</h3>
      <p className="font-body text-white/40 text-sm leading-relaxed">{desc}</p>
    </motion.div>
  )
}

// ─── Home Page ────────────────────────────────────────────────────────────────
export default function Home() {
  const heroTextRef = useRef(null)
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [email, setEmail] = useState('')

  useEffect(() => {
    // GSAP hero text reveal
    if (heroTextRef.current) {
      gsap.fromTo(
        heroTextRef.current.children,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 1.0,
          ease: 'power3.out',
          delay: 0.3,
        }
      )
    }

    // Fetch featured products
    axios
      .get('/api/products?featured=true&limit=4')
      .then((res) => {
        setFeaturedProducts(res.data.products || res.data || [])
      })
      .catch(() => {
        // Use placeholder products if API is unavailable
        setFeaturedProducts([
          { _id: '1', name: 'Urban Shadow Tee', price: 49, originalPrice: 69, rating: 4.8, colors: [{ name: 'Black', hex: '#1a1a1a' }], sizes: ['S','M','L','XL'], isFeatured: true, isNew: true, reviews: [] },
          { _id: '2', name: 'Neon Pulse Tee', price: 59, originalPrice: 79, rating: 4.9, colors: [{ name: 'Cyan', hex: '#00d4ff' }], sizes: ['S','M','L','XL'], isFeatured: true, isNew: false, reviews: [] },
          { _id: '3', name: 'Violet Storm Tee', price: 55, originalPrice: 75, rating: 4.7, colors: [{ name: 'Purple', hex: '#a855f7' }], sizes: ['S','M','L','XL'], isFeatured: true, isNew: false, reviews: [] },
          { _id: '4', name: 'Arctic White Tee', price: 45, originalPrice: 65, rating: 4.6, colors: [{ name: 'White', hex: '#f0f0f0' }], sizes: ['S','M','L','XL'], isFeatured: true, isNew: true, reviews: [] },
        ])
      })
  }, [])

  const handleNewsletterSubmit = (e) => {
    e.preventDefault()
    if (email) {
      toast.success('You\'re on the list! 🦛')
      setEmail('')
    }
  }

  const features = [
    {
      icon: Zap,
      title: 'Premium Quality',
      desc: 'Crafted from 100% organic cotton with superior stitching that lasts.',
      color: '#00d4ff',
    },
    {
      icon: Shield,
      title: 'Bold Designs',
      desc: 'Every piece is designed to make a statement. Wear your identity.',
      color: '#a855f7',
    },
    {
      icon: Truck,
      title: 'Fast Shipping',
      desc: 'Free worldwide shipping on orders over $50. Quick & reliable.',
      color: '#00ffaa',
    },
    {
      icon: Star,
      title: 'Wild Community',
      desc: 'Join thousands of Hippo fans who dare to be different.',
      color: '#ffd700',
    },
  ]

  return (
    <div className="min-h-screen bg-dark">
      {/* ── Hero Section ── */}
      <section
        className="relative w-full flex items-center justify-center overflow-hidden"
        style={{ height: '100vh', minHeight: 600 }}
      >
        {/* 3D Background */}
        <HeroScene />

        {/* Dark gradient overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(5,5,5,0.3) 0%, rgba(5,5,5,0.7) 60%, #050505 100%)',
          }}
        />

        {/* Hero Content */}
        <div
          ref={heroTextRef}
          className="relative z-10 text-center px-6 max-w-5xl mx-auto"
          style={{ pointerEvents: 'none' }}
        >
          {/* Pre-title */}
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 font-display text-xs font-semibold tracking-[0.2em] uppercase"
            style={{
              background: 'rgba(0,212,255,0.1)',
              border: '1px solid rgba(0,212,255,0.25)',
              color: '#00d4ff',
              pointerEvents: 'all',
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ background: '#00d4ff' }}
            />
            New Collection 2024
          </div>

          {/* Main headline */}
          <h1
            className="font-display font-black leading-none mb-4"
            style={{
              fontSize: 'clamp(3.5rem, 12vw, 9rem)',
              letterSpacing: '-0.02em',
            }}
          >
            <span className="block text-white">WEAR</span>
            <span
              className="block"
              style={{
                background: 'linear-gradient(135deg, #00d4ff 0%, #a855f7 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 0 40px rgba(0,212,255,0.4))',
              }}
            >
              THE WILD
            </span>
          </h1>

          <p
            className="font-body text-white/60 mb-8"
            style={{ fontSize: 'clamp(1rem, 2.5vw, 1.4rem)', pointerEvents: 'none' }}
          >
            Premium T-Shirts for the Bold
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-wrap items-center justify-center gap-4"
            style={{ pointerEvents: 'all' }}
          >
            <Link to="/products">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0,212,255,0.5)' }}
                whileTap={{ scale: 0.97 }}
                className="btn-primary flex items-center gap-2 px-8 py-4 text-sm"
              >
                Shop Now <ArrowRight size={16} />
              </motion.button>
            </Link>
            <Link to="/#features">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="btn-secondary px-8 py-4 text-sm"
              >
                Explore
              </motion.button>
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="font-display text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-white/30 to-transparent" />
        </motion.div>
      </section>

      {/* ── Marquee ── */}
      <MarqueeStrip />

      {/* ── Featured Products ── */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span
            className="font-display text-xs font-bold tracking-[0.3em] uppercase mb-3 block"
            style={{ color: '#00d4ff' }}
          >
            Featured Collection
          </span>
          <h2 className="font-display font-black text-5xl md:text-6xl mb-4">
            The Wild Picks
          </h2>
          <p className="font-body text-white/40 text-lg max-w-xl mx-auto">
            Bold designs that make a statement. Crafted for those who refuse to blend in.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product, index) => (
            <ProductCard key={product._id} product={product} index={index} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/products">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="btn-secondary px-10 py-3 inline-flex items-center gap-2"
            >
              View All Products <ArrowRight size={16} />
            </motion.button>
          </Link>
        </div>
      </section>

      {/* ── Why Hippo / Features ── */}
      <section id="features" className="py-24 px-6" style={{ background: '#080808' }}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span
              className="font-display text-xs font-bold tracking-[0.3em] uppercase mb-3 block"
              style={{ color: '#a855f7' }}
            >
              Why Hippo
            </span>
            <h2 className="font-display font-black text-5xl md:text-6xl">
              Built Different
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {features.map((f, i) => (
              <FeatureCard key={f.title} {...f} delay={i * 0.1} />
            ))}
          </div>

          {/* Stats */}
          <div
            className="rounded-3xl p-12 grid grid-cols-2 lg:grid-cols-4 gap-8 border border-white/5"
            style={{ background: '#111' }}
          >
            <StatItem value="50000" suffix="+" label="Happy Customers" />
            <StatItem value="120" suffix="+" label="Unique Designs" />
            <StatItem value="98" suffix="%" label="Satisfaction Rate" />
            <StatItem value="180" suffix="+" label="Countries Shipped" />
          </div>
        </div>
      </section>

      {/* ── About / Story ── */}
      <section id="about" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span
              className="font-display text-xs font-bold tracking-[0.3em] uppercase mb-3 block"
              style={{ color: '#00d4ff' }}
            >
              Our Story
            </span>
            <h2 className="font-display font-black text-5xl mb-6 leading-tight">
              Born from the
              <br />
              <span
                style={{
                  background: 'linear-gradient(135deg, #00d4ff, #a855f7)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Wild Spirit
              </span>
            </h2>
            <p className="font-body text-white/50 text-base leading-relaxed mb-6">
              Hippo was born from a simple idea: fashion should be fearless. Like the
              hippo — misunderstood, powerful, and unapologetically itself — our tees
              are designed for people who embrace their true nature.
            </p>
            <p className="font-body text-white/40 text-base leading-relaxed mb-8">
              Every stitch, every color, every design is intentional. We source only the
              finest organic cotton and work with artists who share our vision of bold,
              sustainable fashion.
            </p>
            <Link to="/products">
              <motion.button
                whileHover={{ scale: 1.04 }}
                className="btn-primary inline-flex items-center gap-2 px-8 py-3"
              >
                Shop the Collection <ArrowRight size={16} />
              </motion.button>
            </Link>
          </motion.div>

          {/* Visual side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div
              className="rounded-3xl p-1 relative overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(0,212,255,0.3), rgba(168,85,247,0.3))',
              }}
            >
              <div
                className="rounded-3xl p-12 flex flex-col gap-6"
                style={{ background: '#111' }}
              >
                <div
                  className="text-center py-12 rounded-2xl"
                  style={{
                    background: 'linear-gradient(135deg, rgba(0,212,255,0.06), rgba(168,85,247,0.06))',
                  }}
                >
                  <div
                    className="text-9xl mb-4"
                    style={{ filter: 'drop-shadow(0 0 30px rgba(0,212,255,0.5))' }}
                  >
                    🦛
                  </div>
                  <p
                    className="font-display font-black text-2xl tracking-widest"
                    style={{
                      background: 'linear-gradient(135deg, #00d4ff, #a855f7)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    WEAR THE WILD
                  </p>
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div
              className="absolute -top-4 -right-4 w-24 h-24 rounded-full blur-2xl opacity-40"
              style={{ background: '#00d4ff' }}
            />
            <div
              className="absolute -bottom-4 -left-4 w-24 h-24 rounded-full blur-2xl opacity-40"
              style={{ background: '#a855f7' }}
            />
          </motion.div>
        </div>
      </section>

      {/* ── Newsletter ── */}
      <section
        className="py-24 px-6 relative overflow-hidden"
        style={{ background: '#080808' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(0,212,255,0.08) 0%, transparent 60%)',
          }}
        />
        <div className="max-w-2xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span
              className="font-display text-xs font-bold tracking-[0.3em] uppercase mb-3 block"
              style={{ color: '#00d4ff' }}
            >
              Stay in the Wild
            </span>
            <h2 className="font-display font-black text-4xl md:text-5xl mb-4">
              Join the Herd
            </h2>
            <p className="font-body text-white/40 mb-8 text-lg">
              Get exclusive drops, early access, and 15% off your first order.
            </p>
            <form
              onSubmit={handleNewsletterSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 px-5 py-3 rounded-lg font-body text-sm"
                required
              />
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                type="submit"
                className="btn-primary px-6 py-3 text-sm whitespace-nowrap"
              >
                Get Early Access
              </motion.button>
            </form>
            <p className="text-white/25 text-xs mt-4 font-body">
              No spam. Unsubscribe anytime.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
