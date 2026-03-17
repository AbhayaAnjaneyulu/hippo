import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Instagram, Twitter, Youtube, Github, Mail } from 'lucide-react'

const socialLinks = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Youtube, href: '#', label: 'YouTube' },
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Mail, href: '#', label: 'Email' },
]

const footerLinks = {
  Shop: [
    { label: 'All Products', path: '/products' },
    { label: 'New Arrivals', path: '/products?filter=new' },
    { label: 'Featured', path: '/products?filter=featured' },
    { label: 'Sale', path: '/products?filter=sale' },
  ],
  Company: [
    { label: 'About Us', path: '/#about' },
    { label: 'Careers', path: '#' },
    { label: 'Press', path: '#' },
    { label: 'Contact', path: '#' },
  ],
  Support: [
    { label: 'FAQ', path: '#' },
    { label: 'Shipping', path: '#' },
    { label: 'Returns', path: '#' },
    { label: 'Size Guide', path: '#' },
  ],
}

export default function Footer() {
  return (
    <footer className="relative bg-black border-t border-white/5 overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 100%, rgba(0,212,255,0.06) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2 mb-6">
              <span className="text-3xl">🦛</span>
              <span
                className="font-display font-black text-3xl tracking-widest"
                style={{
                  background: 'linear-gradient(135deg, #00d4ff, #a855f7)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                HIPPO
              </span>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed mb-6 max-w-xs font-body">
              Premium T-shirts crafted for those who dare to stand out. Wear the wild,
              live the bold.
            </p>
            {/* Social */}
            <div className="flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-lg glass flex items-center justify-center text-white/50 hover:text-primary transition-colors duration-300"
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="font-display font-bold text-sm tracking-widest uppercase text-white/60 mb-4">
                {section}
              </h4>
              <ul className="space-y-3">
                {links.map(({ label, path }) => (
                  <li key={label}>
                    <Link
                      to={path}
                      className="text-white/40 hover:text-primary text-sm transition-colors duration-300 font-body"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-xs font-body tracking-wide">
            &copy; {new Date().getFullYear()} HIPPO. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-white/25 hover:text-white/60 text-xs font-body transition-colors duration-300"
              >
                {item}
              </a>
            ))}
          </div>
          <p className="text-white/20 text-xs font-display tracking-widest">
            WEAR THE WILD
          </p>
        </div>
      </div>
    </footer>
  )
}
