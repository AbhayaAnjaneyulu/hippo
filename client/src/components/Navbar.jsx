import React, { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingCart, User, LogOut, Menu, X, Heart } from 'lucide-react'
import useStore from '../store/useStore'

export default function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const { toggleCart, cartCount, user, logout } = useStore()
  const count = cartCount()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Products', path: '/products' },
    { label: 'About', path: '/#about' },
  ]

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'glass border-b border-white/5 shadow-lg shadow-black/40'
            : 'bg-transparent'
        }`}
        style={{ backdropFilter: scrolled ? 'blur(24px)' : 'none' }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 group no-select"
          >
            <span className="text-2xl">🦛</span>
            <span
              className="font-display font-black text-2xl tracking-widest"
              style={{
                background: 'linear-gradient(135deg, #00d4ff, #a855f7)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              HIPPO
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-display font-medium text-sm tracking-widest uppercase transition-all duration-300 relative group ${
                  location.pathname === link.path
                    ? 'text-primary'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-px bg-primary transition-all duration-300 ${
                    location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Cart */}
            <button
              onClick={toggleCart}
              className="relative p-2 rounded-lg transition-all duration-300 hover:bg-white/5 hover:text-primary text-white/80"
              aria-label="Open cart"
            >
              <ShoppingCart size={20} />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key="badge"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center font-display"
                    style={{ background: '#00d4ff', color: '#050505' }}
                  >
                    {count > 9 ? '9+' : count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* User */}
            {user ? (
              <div className="flex items-center gap-2">
                <span className="hidden md:block text-sm text-white/60 font-display">
                  {user.name}
                </span>
                <button
                  onClick={handleLogout}
                  className="p-2 rounded-lg transition-all duration-300 hover:bg-white/5 hover:text-red-400 text-white/80"
                  title="Logout"
                >
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden md:flex items-center gap-2 p-2 rounded-lg transition-all duration-300 hover:bg-white/5 hover:text-primary text-white/80"
              >
                <User size={20} />
              </Link>
            )}

            {/* Wishlist */}
            <Link
              to="/products"
              className="hidden md:flex p-2 rounded-lg transition-all duration-300 hover:bg-white/5 hover:text-secondary text-white/80"
            >
              <Heart size={20} />
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2 text-white/80 hover:text-white transition"
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed top-16 left-0 right-0 z-40 glass border-b border-white/5"
            style={{ backdropFilter: 'blur(24px)' }}
          >
            <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="font-display font-semibold text-lg tracking-wider uppercase text-white/80 hover:text-primary transition py-2 border-b border-white/5"
                >
                  {link.label}
                </Link>
              ))}
              {!user && (
                <>
                  <Link
                    to="/login"
                    className="font-display font-semibold text-lg tracking-wider uppercase text-white/80 hover:text-primary transition py-2 border-b border-white/5"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="font-display font-semibold text-lg tracking-wider uppercase text-white/80 hover:text-primary transition py-2"
                  >
                    Register
                  </Link>
                </>
              )}
              {user && (
                <button
                  onClick={handleLogout}
                  className="text-left font-display font-semibold text-lg tracking-wider uppercase text-red-400 hover:text-red-300 transition py-2"
                >
                  Logout
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
