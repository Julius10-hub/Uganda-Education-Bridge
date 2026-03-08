'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface School {
  id: string
  name: string
  category: string
  district: string
  region?: string
  email: string
  phone: string
  rating?: number
  description?: string
  website?: string
  address?: string
}

const emptyForm = {
  name: '',
  category: 'secondary',
  district: '',
  region: 'Central',
  email: '',
  phone: '',
  rating: 0,
  description: '',
  website: '',
  address: '',
}

const categories = ['primary', 'secondary', 'university']
const regions = ['Central', 'Northern', 'Eastern', 'Western']

export default function SchoolsManagementPage() {
  const [schools, setSchools] = useState<School[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState(emptyForm)
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('name')

  // Fetch schools from database
  const fetchSchools = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_PHP_API_URL || 'http://localhost:8000'}/api/schools`)
      if (res.ok) {
        const data = await res.json()
        setSchools(data || [])
      } else {
        const err = await res.json()
        setError(err.error || 'Failed to load schools')
      }
    } catch (e) {
      setError('Network error loading schools. Please check your PHP backend configuration.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchSchools()
  }, [])

  const handleOpenModal = (school?: School) => {
    if (school) {
      setEditingId(school.id)
      setFormData({
        name: school.name,
        category: school.category,
        district: school.district,
        region: school.region || 'Central',
        email: school.email,
        phone: school.phone,
        rating: school.rating || 0,
        description: school.description || '',
        website: school.website || '',
        address: school.address || '',
      })
    } else {
      setEditingId(null)
      setFormData(emptyForm)
    }
    setShowModal(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      const payload = { ...formData }
      let res: Response
      if (editingId) {
        res = await fetch(`/api/schools/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
      } else {
        res = await fetch('/api/schools', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
      }

      if (res.ok) {
        setSuccess(editingId ? 'School updated successfully!' : 'School added successfully!')
        setShowModal(false)
        await fetchSchools()
        setTimeout(() => setSuccess(''), 3000)
      } else {
        const err = await res.json()
        setError(err.error || 'Failed to save school')
      }
    } catch (e) {
      setError('Network error. Please check your connection and PHP backend configuration.')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this school? This cannot be undone.')) return
    try {
      const res = await fetch(`/api/schools/${id}`, { method: 'DELETE' })
      if (res.ok) {
        setSuccess('School deleted successfully!')
        await fetchSchools()
        setTimeout(() => setSuccess(''), 3000)
      } else {
        const err = await res.json()
        setError(err.error || 'Failed to delete school')
      }
    } catch (e) {
      setError('Network error. Could not delete school.')
    }
  }

  const filteredSchools = schools
    .filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.district?.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name)
      if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0)
      return 0
    })

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-bold text-primary mb-2 font-montserrat">🏫 Schools Management</h1>
        <p className="text-gray-600">Add, Edit, Delete schools in the PHP/MySQL database • Changes appear instantly on the Schools page</p>
      </motion.div>

      {/* Success / Error Alerts */}
      {success && (
        <div className="bg-green-50 border border-green-300 text-green-700 px-4 py-3 rounded-xl">
          ✅ {success}
        </div>
      )}
      {error && (
        <div className="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded-xl">
          ⚠️ {error}
        </div>
      )}

      {/* Controls */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1">
            <label className="block text-sm font-semibold text-gray-700 mb-2">🔍 Search School</label>
            <input
              type="text"
              placeholder="Search by name or district..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-secondary focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">📊 Sort</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort schools"
              className="px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-secondary focus:outline-none"
            >
              <option value="name">By Name</option>
              <option value="rating">By Rating</option>
            </select>
          </div>
          <button
            onClick={fetchSchools}
            className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg font-semibold transition-colors"
          >
            🔄 Refresh
          </button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleOpenModal()}
            className="bg-primary text-white px-6 py-2 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            ➕ Add School
          </motion.button>
        </div>
      </div>

      {/* DB Connection Status */}
      <div className={`flex items-center gap-2 text-sm px-4 py-2 rounded-lg ${loading ? 'bg-yellow-50 text-yellow-700' : error ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
        <span>{loading ? '⏳ Connecting to database...' : error ? '🔴 Database connection issue' : `🟢 Database connected • ${schools.length} school${schools.length !== 1 ? 's' : ''} loaded`}</span>
      </div>

      {/* Schools Table */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        {loading ? (
          <div className="p-12 text-center">
            <div className="text-5xl mb-4">⏳</div>
            <p className="text-gray-500">Loading schools from database...</p>
          </div>
        ) : filteredSchools.length === 0 ? (
          <div className="p-12 text-center">
            <div className="text-5xl mb-4">🏫</div>
            <p className="text-gray-500 text-lg">{searchTerm ? 'No schools match your search.' : 'No schools yet. Click "Add School" to get started.'}</p>
            {!searchTerm && <p className="text-gray-400 text-sm mt-2">Schools added here will appear instantly on the public Schools page.</p>}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="px-6 py-4 text-left">School Name</th>
                  <th className="px-6 py-4 text-left">Category</th>
                  <th className="px-6 py-4 text-left">District</th>
                  <th className="px-6 py-4 text-left">Contact</th>
                  <th className="px-6 py-4 text-left">Rating</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredSchools.map((school) => (
                  <motion.tr key={school.id} whileHover={{ backgroundColor: '#f9fafb' }} className="transition-colors">
                    <td className="px-6 py-4 font-semibold text-gray-800">{school.name}</td>
                    <td className="px-6 py-4">
                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium capitalize">
                        {school.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{school.district}</td>
                    <td className="px-6 py-4 text-gray-600 text-sm">
                      <div>{school.email}</div>
                      <div>{school.phone}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-yellow-500 font-semibold">⭐ {school.rating ?? 'N/A'}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex justify-center gap-2">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          onClick={() => handleOpenModal(school)}
                          title="Edit school"
                          className="text-blue-500 text-lg px-2 py-1 rounded hover:bg-blue-50"
                        >✏️</motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          onClick={() => handleDelete(school.id)}
                          title="Delete school"
                          className="text-red-500 text-lg px-2 py-1 rounded hover:bg-red-50"
                        >🗑️</motion.button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <h2 className="text-2xl font-bold text-primary mb-6 font-montserrat">
                {editingId ? '✏️ Edit School' : '➕ Add New School'}
              </h2>

              {error && <div className="mb-4 bg-red-50 text-red-700 px-4 py-2 rounded-lg text-sm">⚠️ {error}</div>}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">School Name *</label>
                  <input
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                    placeholder="e.g. Kampala High School"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-1">Category *</label>
                    <select
                      required
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      aria-label="School category"
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                    >
                      {categories.map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1">Region *</label>
                    <select
                      required
                      value={formData.region}
                      onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                      aria-label="Region"
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                    >
                      {regions.map(r => <option key={r} value={r}>{r}</option>)}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-1">District *</label>
                    <input
                      required
                      value={formData.district}
                      onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                      placeholder="e.g. Kampala"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1">Rating (0-5)</label>
                    <input
                      type="number"
                      min="0"
                      max="5"
                      step="0.1"
                      value={formData.rating}
                      onChange={(e) => setFormData({ ...formData, rating: parseFloat(e.target.value) || 0 })}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                      placeholder="4.5"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-1">Email *</label>
                    <input
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                      placeholder="school@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1">Phone *</label>
                    <input
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                      placeholder="+256 700 000000"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Address</label>
                  <input
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                    placeholder="Physical address"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Website</label>
                  <input
                    type="url"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                    placeholder="https://school-website.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Description</label>
                  <textarea
                    rows={3}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                    placeholder="Brief description of the school..."
                  />
                </div>
                <div className="flex gap-4 pt-4">
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex-1 bg-primary text-white py-3 rounded-xl font-semibold hover:bg-opacity-90 transition-colors disabled:opacity-60"
                  >
                    {saving ? '⏳ Saving...' : editingId ? 'Update School' : 'Add School to Database'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-300 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
