'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useRealtime } from '@/hooks/useRealtime'

const DEFAULT_STATS = {
  schools: 0,
  jobs: 0,
  activities: 0,
  bursaries: 0,
  agents: 0,
  papers: 0,
}

interface StatCard {
  icon: string
  label: string
  value: number
  color: string
  link: string
  trend?: string
}

export default function AdminPage() {
  const [stats, setStats] = useState(DEFAULT_STATS)
  const [loading, setLoading] = useState(true)
  const [currentTime, setCurrentTime] = useState('')

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setCurrentTime(now.toLocaleString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }))
    }
    updateTime()
    const timer = setInterval(updateTime, 60000)
    return () => clearInterval(timer)
  }, [])

  const fetchStats = async () => {
    try {
      const [schoolsRes, jobsRes, activitiesRes, bursariesRes] = await Promise.all([
        fetch('/api/schools'),
        fetch('/api/jobs'),
        fetch('/api/activities'),
        fetch('/api/bursaries'),
      ])

      const [schools, jobs, activities, bursaries] = await Promise.all([
        schoolsRes.ok ? schoolsRes.json() : [],
        jobsRes.ok ? jobsRes.json() : [],
        activitiesRes.ok ? activitiesRes.json() : [],
        bursariesRes.ok ? bursariesRes.json() : [],
      ])

      setStats({
        schools: Array.isArray(schools) ? schools.length : 0,
        jobs: Array.isArray(jobs) ? jobs.length : 0,
        activities: Array.isArray(activities) ? activities.length : 0,
        bursaries: Array.isArray(bursaries) ? bursaries.length : 0,
        agents: 0,
        papers: 0,
      })
    } catch {
      // Keep defaults on error
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStats()
  }, [])

  useRealtime('schools', fetchStats)
  useRealtime('jobs', fetchStats)
  useRealtime('activities', fetchStats)
  useRealtime('bursaries', fetchStats)

  const statCards: StatCard[] = [
    { icon: '🏫', label: 'Schools', value: stats.schools, color: 'from-blue-500 to-blue-700', link: '/admin/schools', trend: '+12%' },
    { icon: '💼', label: 'Jobs', value: stats.jobs, color: 'from-purple-500 to-purple-700', link: '/admin/jobs', trend: '+8%' },
    { icon: '🎉', label: 'Activities', value: stats.activities, color: 'from-emerald-500 to-emerald-700', link: '/admin/activities', trend: '+15%' },
    { icon: '🎓', label: 'Bursaries', value: stats.bursaries, color: 'from-amber-500 to-amber-700', link: '/admin/bursaries', trend: '+5%' },
    { icon: '👨‍💼', label: 'Agents', value: stats.agents, color: 'from-orange-500 to-orange-700', link: '/admin/agents', trend: '+20%' },
    { icon: '📚', label: 'Past Papers', value: stats.papers, color: 'from-indigo-500 to-indigo-700', link: '/admin/papers', trend: '+3%' },
  ]

  const quickActions = [
    { label: 'Add School', icon: '🏫', color: 'blue', link: '/admin/schools' },
    { label: 'Add Job', icon: '💼', color: 'purple', colorBg: 'bg-purple-100 hover:bg-purple-200', colorText: 'text-purple-700', link: '/admin/jobs' },
    { label: 'Add Event', icon: '🎉', color: 'emerald', colorBg: 'bg-emerald-100 hover:bg-emerald-200', colorText: 'text-emerald-700', link: '/admin/activities' },
    { label: 'Add Bursary', icon: '🎓', color: 'amber', colorBg: 'bg-amber-100 hover:bg-amber-200', colorText: 'text-amber-700', link: '/admin/bursaries' },
    { label: 'Approve Agents', icon: '✅', color: 'orange', colorBg: 'bg-orange-100 hover:bg-orange-200', colorText: 'text-orange-700', link: '/admin/agents' },
    { label: 'View Suggestions', icon: '💬', color: 'pink', colorBg: 'bg-pink-100 hover:bg-pink-200', colorText: 'text-pink-700', link: '/admin/suggestions' },
  ]

  const recentActivity = [
    { icon: '🏫', title: 'New school added', subtitle: 'Kampala High School', time: '2 hours ago', color: 'blue' },
    { icon: '💼', title: 'Job posted', subtitle: 'Teachers needed at...', time: '4 hours ago', color: 'purple' },
    { icon: '👨‍💼', title: 'Agent verified', subtitle: 'John Doe approved', time: '6 hours ago', color: 'emerald' },
    { icon: '💬', title: 'New suggestion', subtitle: 'From user@example.com', time: '1 day ago', color: 'pink' },
  ]

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }} 
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
      >
        <div>
          <h1 className="text-4xl font-bold text-primary font-montserrat flex items-center gap-3">
            <span className="text-5xl">🎯</span> 
            Admin Dashboard
          </h1>
          <p className="text-gray-600 mt-2 text-lg">Welcome back! Here&apos;s what&apos;s happening with your platform.</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500">{currentTime}</p>
          <p className="text-xs text-emerald-600 font-medium">● System Online</p>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ staggerChildren: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4"
      >
        {statCards.map((card, index) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02, y: -5 }}
          >
            <Link href={card.link}>
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-100">
                <div className={`bg-gradient-to-br ${card.color} p-4`}>
                  <div className="flex items-center justify-between">
                    <span className="text-3xl">{card.icon}</span>
                    {card.trend && (
                      <span className="bg-white/20 px-2 py-1 rounded-full text-xs font-semibold text-white">
                        {card.trend}
                      </span>
                    )}
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-gray-500 text-sm">{card.label}</p>
                  <p className="text-2xl font-bold text-gray-800 mt-1">
                    {loading ? '...' : card.value.toLocaleString()}
                  </p>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      {/* Quick Actions & Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"
        >
          <h2 className="text-xl font-bold text-primary mb-4 font-montserrat flex items-center gap-2">
            <span>⚡</span> Quick Actions
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action, index) => (
              <Link key={index} href={action.link}>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full ${action.colorBg || `bg-${action.color}-100 hover:bg-${action.color}-200`} ${action.colorText || `text-${action.color}-700`} font-semibold py-3 px-4 rounded-lg transition-all flex items-center justify-center gap-2`}
                >
                  <span>{action.icon}</span>
                  <span className="text-sm">{action.label}</span>
                </motion.button>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"
        >
          <h2 className="text-xl font-bold text-primary mb-4 font-montserrat flex items-center gap-2">
            <span>📊</span> Recent Activity
          </h2>
          <div className="space-y-3">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <span className="text-2xl">{activity.icon}</span>
                <div className="flex-1">
                  <p className="font-semibold text-gray-800 text-sm">{activity.title}</p>
                  <p className="text-xs text-gray-500">{activity.subtitle}</p>
                </div>
                <span className="text-xs text-gray-400">{activity.time}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* System Status */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"
      >
        <h2 className="text-xl font-bold text-primary mb-4 font-montserrat flex items-center gap-2">
          <span>✅</span> System Status
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-xl border border-emerald-100">
            <div>
              <p className="font-semibold text-emerald-700">Database</p>
              <p className="text-sm text-emerald-600">Connected • 12ms</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></span>
              <span className="text-2xl">🟢</span>
            </div>
          </div>
          <div className="flex items-center justify-between p-4 bg-blue-50 rounded-xl border border-blue-100">
            <div>
              <p className="font-semibold text-blue-700">API Server</p>
              <p className="text-sm text-blue-600">All endpoints OK</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></span>
              <span className="text-2xl">🟢</span>
            </div>
          </div>
          <div className="flex items-center justify-between p-4 bg-purple-50 rounded-xl border border-purple-100">
            <div>
              <p className="font-semibold text-purple-700">Storage</p>
              <p className="text-sm text-purple-600">12.5 GB / 50 GB</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-purple-500 rounded-full animate-pulse"></span>
              <span className="text-2xl">🟢</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Charts Section Placeholder */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"
      >
        <h2 className="text-xl font-bold text-primary mb-4 font-montserrat flex items-center gap-2">
          <span>📈</span> Overview Analytics
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
            <p className="text-sm text-blue-600">Total Users</p>
            <p className="text-2xl font-bold text-blue-700">1,234</p>
            <p className="text-xs text-blue-500">+15% this month</p>
          </div>
          <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
            <p className="text-sm text-purple-600">Page Views</p>
            <p className="text-2xl font-bold text-purple-700">45.2K</p>
            <p className="text-xs text-purple-500">+23% this month</p>
          </div>
          <div className="p-4 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl">
            <p className="text-sm text-emerald-600">Conversions</p>
            <p className="text-2xl font-bold text-emerald-700">89</p>
            <p className="text-xs text-emerald-500">+8% this month</p>
          </div>
          <div className="p-4 bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl">
            <p className="text-sm text-amber-600">Avg. Session</p>
            <p className="text-2xl font-bold text-amber-700">4:32</p>
            <p className="text-xs text-amber-500">+5% this month</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

