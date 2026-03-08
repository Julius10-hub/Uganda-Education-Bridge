'use client'

import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

export default function AdminSidebar() {
  const router = useRouter()
  const pathname = usePathname()
  const [loading, setLoading] = useState(false)
  const [isOpen, setIsOpen] = useState(true)
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null)

  const handleLogout = async () => {
    setLoading(true)
    try {
      document.cookie = 'sb-access-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;'
      router.push('/admin/login')
    } catch {
      // Handle error silently
    } finally {
      setLoading(false)
    }
  }

  const menuItems = [
    { 
      label: 'Dashboard', 
      href: '/admin', 
      icon: '📊',
      description: 'Overview & Stats'
    },
    { 
      label: 'Schools', 
      href: '/admin/schools', 
      icon: '🏫',
      description: 'Manage Schools'
    },
    { 
      label: 'Jobs', 
      href: '/admin/jobs', 
      icon: '💼',
      description: 'Job Listings'
    },
    { 
      label: 'Market', 
      href: '/admin/market', 
      icon: '🛒',
      description: 'Marketplace'
    },
    { 
      label: 'Activities', 
      href: '/admin/activities', 
      icon: '🎉',
      description: 'Events'
    },
    { 
      label: 'Bursaries', 
      href: '/admin/bursaries', 
      icon: '🎓',
      description: 'Scholarships'
    },
    { 
      label: 'Past Papers', 
      href: '/admin/papers', 
      icon: '📚',
      description: 'E-Library'
    },
    { 
      label: 'Agents', 
      href: '/admin/agents', 
      icon: '👨‍💼',
      description: 'Monitoring'
    },
    { 
      label: 'Users', 
      href: '/admin/users', 
      icon: '👥',
      description: 'User Mgmt'
    },
    { 
      label: 'Suggestions', 
      href: '/admin/suggestions', 
      icon: '💬',
      description: 'Feedback'
    },
    { 
      label: 'Analytics', 
      href: '/admin/analytics', 
      icon: '📈',
      description: 'Reports'
    },
    { 
      label: 'Settings', 
      href: '/admin/settings', 
      icon: '⚙️',
      description: 'Configuration'
    },
  ]

  return (
    <motion.aside
      initial={false}
      animate={{ width: isOpen ? 280 : 80 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white min-h-screen fixed left-0 top-0 overflow-y-auto overflow-x-hidden z-50 shadow-2xl"
    >
      {/* Logo Section */}
      <div className="p-4 border-b border-slate-700/50">
        <div className="flex items-center justify-between">
          <Link href="/admin" className="flex items-center gap-3 group">
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center shadow-lg"
            >
              <span className="text-2xl">🎓</span>
            </motion.div>
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <h2 className="text-xl font-bold font-montserrat text-white">UEB</h2>
                  <p className="text-xs text-slate-400">Admin Panel</p>
                </motion.div>
              )}
            </AnimatePresence>
          </Link>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 hover:bg-slate-700/50 rounded-lg transition-all duration-200 text-slate-400 hover:text-white"
          >
            <motion.span
              animate={{ rotate: isOpen ? 0 : 180 }}
              transition={{ duration: 0.3 }}
            >
              ◀
            </motion.span>
          </button>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="p-3 space-y-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <motion.div key={item.href} whileHover={{ scale: 1.02 }}>
              <Link
                href={item.href}
                className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group relative ${
                  isActive
                    ? 'bg-gradient-to-r from-amber-500/20 to-transparent text-amber-400 border-l-4 border-amber-500'
                    : 'text-slate-300 hover:bg-slate-700/30 hover:text-white'
                }`}
              >
                {/* Active indicator */}
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-amber-500 rounded-r-full"
                  />
                )}
                
                <span className={`text-xl ${isActive ? 'scale-110' : 'group-hover:scale-110'} transition-transform`}>
                  {item.icon}
                </span>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex-1 min-w-0"
                    >
                      <p className={`font-medium truncate ${isActive ? 'text-amber-400' : ''}`}>
                        {item.label}
                      </p>
                      <p className="text-xs text-slate-500 truncate">
                        {item.description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
                
                {/* Hover tooltip when collapsed */}
                {!isOpen && (
                  <div className="absolute left-full ml-2 px-3 py-2 bg-slate-800 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50 shadow-xl">
                    {item.label}
                  </div>
                )}
              </Link>
            </motion.div>
          )
        })}
      </nav>

      {/* User Profile Section */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="p-4 border-t border-slate-700/50 mx-3 mt-4"
          >
            <div className="bg-gradient-to-r from-slate-800 to-slate-700/50 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold">
                  A
                </div>
                <div>
                  <p className="text-sm font-medium text-white">Admin User</p>
                  <p className="text-xs text-slate-400">Administrator</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Logout Button */}
      <div className="p-3 border-t border-slate-700/50 absolute bottom-0 left-0 right-0">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleLogout}
          disabled={loading}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 bg-red-500/10 text-red-400 hover:bg-red-500/20 disabled:opacity-50 justify-center ${
            !isOpen ? 'justify-center' : ''
          }`}
        >
          <motion.span
            animate={loading ? { rotate: 360 } : { rotate: 0 }}
            transition={loading ? { duration: 1, repeat: Infinity, ease: 'linear' } : {}}
            className="text-xl"
          >
            🚪
          </motion.span>
          <AnimatePresence>
            {isOpen && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="font-medium"
              >
                {loading ? 'Logging out...' : 'Logout'}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </motion.aside>
  )
}

