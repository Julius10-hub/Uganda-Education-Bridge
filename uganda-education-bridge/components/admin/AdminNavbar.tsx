'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function AdminNavbar() {
  const [searchQuery, setSearchQuery] = useState('')
  const [notificationCount, setNotificationCount] = useState(3)
  const [showNotifications, setShowNotifications] = useState(false)
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 60000)
    return () => clearInterval(timer)
  }, [])

  const notifications = [
    { id: 1, message: 'New suggestion submitted', time: '5 min ago' },
    { id: 2, message: 'New agent registered', time: '1 hour ago' },
    { id: 3, message: 'System update completed', time: '2 hours ago' },
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white border-b-2 border-gray-200 sticky top-0 z-40 shadow-sm"
    >
      <div className="ml-64 px-6 py-4 flex items-center justify-between transition-all duration-300">
        {/* Left Section - Logo & Search */}
        <div className="flex items-center gap-6 flex-1">
          <h1 className="text-2xl font-bold text-primary font-montserrat">🎓 UEB Admin</h1>
          
          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md">
            <div className="w-full relative">
              <input
                type="text"
                placeholder="Search schools, jobs, events..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border-2 border-gray-300 focus:border-secondary focus:outline-none transition-colors bg-gray-50"
              />
              <span className="absolute right-3 top-2.5 text-gray-400">🔍</span>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Time */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm text-gray-600 font-roboto hidden sm:block"
          >
            {time.toLocaleTimeString('en-US', {
              hour: '2-digit',
              minute: '2-digit',
              hour12: true,
            })}
          </motion.div>

          {/* Divider */}
          <div className="h-6 w-px bg-gray-300" />

          {/* Notifications */}
          <div className="relative">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <span className="text-2xl">🔔</span>
              {notificationCount > 0 && (
                <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {notificationCount}
                </span>
              )}
            </motion.button>

            {/* Notification Dropdown */}
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden z-50"
              >
                <div className="bg-primary text-white px-4 py-3 font-semibold">
                  Notifications
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className="px-4 py-3 border-b border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer"
                    >
                      <p className="text-sm font-semibold text-gray-800">{notif.message}</p>
                      <p className="text-xs text-gray-500 mt-1">{notif.time}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-gray-50 px-4 py-2 text-center text-sm text-primary font-semibold cursor-pointer hover:bg-gray-100">
                  View All
                </div>
              </motion.div>
            )}
          </div>

          {/* User Profile */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100 cursor-pointer hover:bg-gray-200 transition"
          >
            <span className="text-xl">👤</span>
            <span className="text-sm font-semibold text-primary font-roboto">
              Admin
            </span>
          </motion.div>
        </div>
      </div>
    </motion.nav>
  )
}
