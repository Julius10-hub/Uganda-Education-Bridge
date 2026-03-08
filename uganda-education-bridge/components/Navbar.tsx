'use client'

import Link from 'next/link'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Schools', href: '/schools' },
    { name: 'Bursaries', href: '/bursaries' },
    { name: 'Market', href: '/market' },
    { name: 'Jobs', href: '/jobs' },
    { name: 'Activities', href: '/activities' },
    { name: 'Past Papers', href: '/pastpapers' },
    { name: 'Agents', href: '/agents' },
  ]

  return (
    <nav className="bg-primary text-white shadow-xl sticky top-0 z-50 border-b-2 border-secondary">
      <div className="container-custom">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <motion.div 
              className="text-3xl font-bold text-secondary group-hover:scale-110 transition-transform"
              whileHover={{ rotate: 10 }}
            >
              🎓
            </motion.div>
            <div className="hidden md:block">
              <div className="text-xl font-bold font-montserrat">UEB</div>
              <div className="text-xs text-gray-300 font-roboto">Education Bridge</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="relative px-3 py-2 text-sm font-medium transition-colors duration-200 hover:text-secondary group"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-secondary group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
            <Link
              href="/login"
              className="ml-4 px-4 py-2 bg-secondary text-primary font-semibold rounded-lg hover:bg-opacity-90 transition-all duration-300"
            >
              Login
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden flex flex-col gap-1.5"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            <div className={`w-6 h-0.5 bg-white transition-transform ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <div className={`w-6 h-0.5 bg-white transition-opacity ${mobileMenuOpen ? 'opacity-0' : ''}`} />
            <div className={`w-6 h-0.5 bg-white transition-transform ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden pb-4 flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="px-4 py-2 hover:bg-secondary/20 rounded transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="/login"
              className="px-4 py-2 bg-secondary text-primary font-semibold rounded transition-colors hover:bg-opacity-90"
              onClick={() => setMobileMenuOpen(false)}
            >
              Login
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
