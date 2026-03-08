'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRealtime } from '@/hooks/useRealtime'

interface Activity {
  id: string
  title: string
  category: string
  description: string
  location: string
  date: string
  organizer?: string
  status?: 'upcoming' | 'ongoing' | 'completed' | 'cancelled'
}

type ActivityFormData = {
  title: string
  category: string
  description: string
  location: string
  date: string
  organizer: string
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled'
}

const emptyForm: ActivityFormData = {
  title: '',
  category: 'School Activities',
  description: '',
  location: '',
  date: '',
  organizer: 'Uganda Education Bridge',
  status: 'upcoming',
}

const categories = ['School Activities', 'Competitions', 'Workshops', 'Education Bridge Events']

export default function ActivitiesManagementPage() {
  const [activities, setActivities] = useState<Activity[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState<ActivityFormData>(emptyForm)
  const [searchTerm, setSearchTerm] = useState('')

  const fetchActivities = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_PHP_API_URL || 'http://localhost:8000'}/api/activities`)
      if (res.ok) {
        const data = await res.json()
        setActivities(data || [])
      } else {
        const err = await res.json()
        setError(err.error || 'Failed to load activities')
      }
    } catch {
      setError('Network error. Please check your PHP backend configuration.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchActivities()
  }, [])

  // Realtime subscription
  useRealtime('activities', () => {
    fetchActivities()
  })

  const handleOpenModal = (activity?: Activity) => {
    if (activity) {
      setEditingId(activity.id)
      setFormData({
        title: activity.title,
        category: activity.category,
        description: activity.description,
        location: activity.location,
        date: activity.date,
        organizer: activity.organizer || 'Uganda Education Bridge',
        status: activity.status || 'upcoming',
      })
    } else {
      setEditingId(null)
      setFormData(emptyForm)
    }
    setError('')
    setShowModal(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      let res: Response
      if (editingId) {
        res = await fetch(`${process.env.NEXT_PUBLIC_PHP_API_URL || 'http://localhost:8000'}/api/activities?id=${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        })
      } else {
        res = await fetch(`${process.env.NEXT_PUBLIC_PHP_API_URL || 'http://localhost:8000'}/api/activities`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        })
      }
      if (res.ok) {
        setSuccess(editingId ? 'Activity updated!' : 'Activity added!')
        setShowModal(false)
        await fetchActivities()
        setTimeout(() => setSuccess(''), 3000)
      } else {
        const err = await res.json()
        setError(err.error || 'Failed to save activity')
      }
    } catch {
      setError('Network error. Please check your PHP backend configuration.')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this event?')) return
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_PHP_API_URL || 'http://localhost:8000'}/api/activities?id=${id}`, { method: 'DELETE' })
      if (res.ok) {
        setSuccess('Activity deleted!')
        await fetchActivities()
        setTimeout(() => setSuccess(''), 3000)
      } else {
        const err = await res.json()
        setError(err.error || 'Failed to delete')
      }
    } catch {
      setError('Network error.')
    }
  }

  const filtered = activities.filter(a =>
    a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.location.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-bold text-primary mb-2 font-montserrat">🎉 Activities & Events</h1>
        <p className="text-gray-600">Manage events and activities • Changes appear instantly on the Activities page</p>
      </motion.div>

      {success && <div className="bg-green-50 border border-green-300 text-green-700 px-4 py-3 rounded-xl">✅ {success}</div>}
      {error && <div className="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded-xl">⚠️ {error}</div>}

      <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col md:flex-row gap-4 items-end">
        <div className="flex-1">
          <label className="block text-sm font-semibold text-gray-700 mb-2">🔍 Search</label>
          <input
            placeholder="Search activities..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-secondary focus:outline-none"
          />
        </div>
        <button onClick={fetchActivities} className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg font-semibold">🔄 Refresh</button>
        <motion.button
          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          onClick={() => handleOpenModal()}
          className="bg-primary text-white px-6 py-2 rounded-lg font-semibold"
        >
          ➕ Add Event
        </motion.button>
      </div>

      <div className={`flex items-center gap-2 text-sm px-4 py-2 rounded-lg ${loading ? 'bg-yellow-50 text-yellow-700' : error ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
        {loading ? '⏳ Connecting...' : error ? '🔴 Database issue' : `🟢 Connected • ${activities.length} activities`}
      </div>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-gray-500">⏳ Loading...</div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center text-gray-500">{searchTerm ? 'No activities match.' : 'No events yet. Click "Add Event" to start.'}</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="px-6 py-4 text-left">Title</th>
                  <th className="px-6 py-4 text-left">Category</th>
                  <th className="px-6 py-4 text-left">Date</th>
                  <th className="px-6 py-4 text-left">Location</th>
                  <th className="px-6 py-4 text-left">Status</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filtered.map(a => (
                  <motion.tr key={a.id} whileHover={{ backgroundColor: '#f9fafb' }}>
                    <td className="px-6 py-4 font-semibold">{a.title}</td>
                    <td className="px-6 py-4"><span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">{a.category}</span></td>
                    <td className="px-6 py-4 text-gray-600">{a.date}</td>
                    <td className="px-6 py-4 text-gray-600">{a.location}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        a.status === 'upcoming' ? 'bg-blue-100 text-blue-700' :
                        a.status === 'ongoing' ? 'bg-green-100 text-green-700' :
                        a.status === 'completed' ? 'bg-gray-100 text-gray-700' :
                        'bg-red-100 text-red-700'
                      }`}>{a.status || 'upcoming'}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex justify-center gap-2">
                        <button onClick={() => handleOpenModal(a)} title="Edit" className="text-blue-500 text-lg">✏️</button>
                        <button onClick={() => handleDelete(a.id)} title="Delete" className="text-red-500 text-lg">🗑️</button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <AnimatePresence>
        {showModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
              className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <h2 className="text-2xl font-bold text-primary mb-6">{editingId ? '✏️ Edit Event' : '➕ Add Event'}</h2>
              {error && <div className="mb-4 bg-red-50 text-red-700 px-4 py-2 rounded-lg text-sm">⚠️ {error}</div>}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">Title *</label>
                  <input required value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none" placeholder="Event title" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-1">Category *</label>
                    <select value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}
                      aria-label="Category" className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none">
                      {categories.map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1">Date *</label>
                    <input required type="date" value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })}
                      title="Event date" aria-label="Event date" className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-1">Location *</label>
                    <input required value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none" placeholder="e.g. Kampala" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1">Organizer *</label>
                    <input required value={formData.organizer} onChange={e => setFormData({ ...formData, organizer: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none" placeholder="Organizing school/body" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Description *</label>
                  <textarea required rows={3} value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none" placeholder="Describe the event..." />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Status</label>
                  <select value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value as any })}
                    aria-label="Status" className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none">
                    <option value="upcoming">Upcoming</option>
                    <option value="ongoing">Ongoing</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
                <div className="flex gap-4 pt-4">
                  <button type="submit" disabled={saving} className="flex-1 bg-primary text-white py-3 rounded-xl font-semibold disabled:opacity-60">
                    {saving ? '⏳ Saving...' : editingId ? 'Update Event' : 'Add to Database'}
                  </button>
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold">Cancel</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
