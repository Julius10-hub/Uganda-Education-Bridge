'use client'

import { motion } from 'framer-motion'

export default function AnalyticsPage() {
  const stats = [
    { label: 'Page Views', value: '45,231', growth: '+12%' },
    { label: 'Active Users', value: '2,340', growth: '+8%' },
    { label: 'New Registrations', value: '342', growth: '+15%' },
    { label: 'Conversion Rate', value: '3.2%', growth: '-2%' },
  ]

  const topDistricts = [
    { district: 'Kampala', schools: 120, percentage: 23 },
    { district: 'Wakiso', schools: 85, percentage: 16 },
    { district: 'Mukono', schools: 45, percentage: 9 },
    { district: 'Masaka', schools: 38, percentage: 7 },
    { district: 'Jinja', schools: 35, percentage: 7 },
  ]

  const topCategories = [
    { category: 'Secondary', count: 220, percentage: 42 },
    { category: 'Primary', count: 180, percentage: 34 },
    { category: 'Vocational', count: 78, percentage: 15 },
    { category: 'University', count: 45, percentage: 9 },
  ]

  const trafficSources = [
    { source: 'Direct', percentage: 45, color: 'text-blue-600', bg: 'bg-blue-50' },
    { source: 'Organic Search', percentage: 30, color: 'text-green-600', bg: 'bg-green-50' },
    { source: 'Social Media', percentage: 15, color: 'text-purple-600', bg: 'bg-purple-50' },
    { source: 'Referral', percentage: 10, color: 'text-orange-600', bg: 'bg-orange-50' },
  ]

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-bold text-primary mb-2 font-montserrat">📈 Analytics & Reports</h1>
        <p className="text-gray-600">Platform Statistics • Usage Trends • Performance Metrics</p>
      </motion.div>

      {/* Stats Cards */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div key={i} whileHover={{ translateY: -5 }} className="bg-white rounded-2xl shadow-lg p-6">
            <p className="text-gray-600 text-sm font-semibold">{stat.label}</p>
            <p className="text-3xl font-bold text-primary mt-2">{stat.value}</p>
            <p className={`text-sm mt-2 ${stat.growth.includes('+') ? 'text-green-600' : 'text-red-600'}`}>
              {stat.growth} vs last month
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Key Insights */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-primary mb-6">📊 Key Insights</h2>
        <div className="space-y-4">
          <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
            <p className="font-semibold text-blue-900">Most Popular Section</p>
            <p className="text-blue-700">Schools Directory - 12,453 views this month</p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
            <p className="font-semibold text-green-900">Engagement Rate</p>
            <p className="text-green-700">35% of users download past papers regularly</p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500">
            <p className="font-semibold text-purple-900">User Satisfaction</p>
            <p className="text-purple-700">4.7/5 average rating across all services</p>
          </div>
        </div>
      </motion.div>

      {/* Top Districts */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-primary mb-6">🗺️ Schools by District</h2>
        <div className="space-y-4">
          {topDistricts.map((d) => (
            <div key={d.district} className="flex items-center gap-4">
              <span className="w-24 font-semibold text-gray-700">{d.district}</span>
              <div className="flex-1 bg-gray-200 rounded-full h-4">
                <div
                  className="bg-primary rounded-full h-4 transition-all duration-500"
                  style={{ width: `${d.percentage}%` }}
                />
              </div>
              <span className="w-20 text-right text-gray-600">{d.schools} schools</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Schools by Category */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-primary mb-6">🏫 Schools by Category</h2>
        <div className="space-y-4">
          {topCategories.map((c) => (
            <div key={c.category} className="flex items-center gap-4">
              <span className="w-28 font-semibold text-gray-700">{c.category}</span>
              <div className="flex-1 bg-gray-200 rounded-full h-4">
                <div
                  className="bg-secondary rounded-full h-4 transition-all duration-500"
                  style={{ width: `${c.percentage}%` }}
                />
              </div>
              <span className="w-20 text-right text-gray-600">{c.count} schools</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Traffic Sources */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-primary mb-6">🌐 Traffic Sources</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {trafficSources.map((t) => (
            <div key={t.source} className={`text-center p-4 ${t.bg} rounded-lg`}>
              <div className={`text-3xl font-bold ${t.color}`}>{t.percentage}%</div>
              <p className="text-gray-600 mt-1">{t.source}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Export Button */}
      <div className="text-center">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="btn-primary"
          onClick={() => alert('Report export feature coming soon!')}
        >
          📊 Export Full Report
        </motion.button>
      </div>
    </div>
  )
}
