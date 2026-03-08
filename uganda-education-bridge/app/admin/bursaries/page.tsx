'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRealtime } from '@/hooks/useRealtime'

interface Bursary {
  id: string
  title: string
  amount: number
  currency?: string
  deadline: string
  description?: string
  eligibility?: string
  organization?: string
  contact_email?: string
  status?: 'open' | 'closed' | 'suspended'
  created_at?: string
}

type BursaryFormData = {
  title: string
  amount: number
  currency: string
  deadline: string
  description: string
  eligibility: string
  organization: string
  contact_email: string
  status: 'open' | 'closed' | 'suspended'
}

const emptyForm: BursaryFormData = {
  title: '',
  amount: 0,
  currency: 'UGX',
  deadline: '',
  description: '',
  eligibility: 'Open to all Ugandan students',
  organization: '',
  contact_email: '',
  status: 'open',
}

export default function AdminBursariesPage() {
  const [bursaries, setBursaries] = useState<Bursary[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState<BursaryFormData>(emptyForm)
  const [searchTerm, setSearchTerm] = useState('')

  const fetchBursaries = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_PHP_API_URL || 'http://localhost:8000'}/api/bursaries`)
      if (res.ok) {
        const data = await res.json()
        setBursaries(data || [])
      } else {
        const err = await res.json()
        setError(err.error || 'Failed to load bursaries')
      }
    } catch {
      setError('Network error loading bursaries. Please check your PHP backend configuration.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBursaries()
  }, [])

  // Realtime subscription - auto-refresh when DB changes
  useRealtime('bursaries', () => {
    fetchBursaries()
  })

  const handleOpenModal = (bursary?: Bursary) => {
    if (bursary) {
      setEditingId(bursary.id)
      setFormData({
        title: bursary.title,
        amount: bursary.amount,
        currency: bursary.currency || 'UGX',
        deadline: bursary.deadline,
        description: bursary.description || '',
        eligibility: bursary.eligibility || '',
        organization: bursary.organization || '',
        contact_email: bursary.contact_email || '',
        status: bursary.status || 'open',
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
        res = await fetch(`/api/bursaries/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        })
      } else {
        res = await fetch('/api/bursaries', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        })
      }
      if (res.ok) {
        setSuccess(editingId ? 'Bursary updated!' : 'Bursary added successfully!')
        setShowModal(false)
        await fetchBursaries()
        setTimeout(() => setSuccess(''), 3000)
      } else {
        const err = await res.json()
        setError(err.error || 'Failed to save bursary')
      }
    } catch {
      setError('Network error. Please check your PHP backend configuration.')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this bursary? This cannot be undone.')) return
    try {
      const res = await fetch(`/api/bursaries/${id}`, { method: 'DELETE' })
      if (res.ok) {
        setSuccess('Bursary deleted!')
        await fetchBursaries()
        setTimeout(() => setSuccess(''), 3000)
      } else {
        const err = await res.json()
        setError(err.error || 'Failed to delete bursary')
      }
    } catch {
      setError('Network error. Could not delete bursary.')
    }
  }

  const filtered = bursaries.filter(b =>
    b.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (b.organization || '').toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-bold text-primary mb-2 font-montserrat">💰 Bursaries Management</h1>
        <p className="text-gray-600">Add, edit, delete bursaries • Changes appear instantly on the Bursaries page</p>
      </motion.div>

      {success && <div className="bg-green-50 border border-green-300 text-green-700 px-4 py-3 rounded-xl">✅ {success}</div>}
      {error && <div className="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded-xl">⚠️ {error}</div>}

      <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col md:flex-row gap-4 items-end">
        <div className="flex-1">
          <label className="block text-sm font-semibold text-gray-700 mb-2">🔍 Search</label>
          <input
            placeholder="Search bursaries..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-secondary focus:outline-none"
          />
        </div>
        <button onClick={fetchBursaries} className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg font-semibold transition-colors">🔄 Refresh</button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => handleOpenModal()}
          className="bg-primary text-white px-6 py-2 rounded-lg font-semibold"
        >
          ➕ Add Bursary
        </motion.button>
      </div>

      <div className={`flex items-center gap-2 text-sm px-4 py-2 rounded-lg ${loading ? 'bg-yellow-50 text-yellow-700' : error ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
        {loading ? '⏳ Connecting...' : error ? '🔴 Database connection issue' : `🟢 Database connected • ${bursaries.length} bursaries loaded`}
      </div>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-gray-500">⏳ Loading bursaries...</div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-gray-500">{searchTerm ? 'No bursaries match your search.' : 'No bursaries yet. Click "Add Bursary" to start.'}</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="px-6 py-4 text-left">Title</th>
                  <th className="px-6 py-4 text-left">Organization</th>
                  <th className="px-6 py-4 text-left">Amount</th>
                  <th className="px-6 py-4 text-left">Deadline</th>
                  <th className="px-6 py-4 text-left">Status</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filtered.map(b => (
                  <motion.tr key={b.id} whileHover={{ backgroundColor: '#f9fafb' }}>
                    <td className="px-6 py-4 font-semibold">{b.title}</td>
                    <td className="px-6 py-4 text-gray-600">{b.organization || '—'}</td>
                    <td className="px-6 py-4 text-secondary font-semibold">{b.currency || 'UGX'} {Number(b.amount).toLocaleString()}</td>
                    <td className="px-6 py-4 text-gray-600">{b.deadline}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${b.status === 'open' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {b.status || 'open'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex justify-center gap-2">
                        <button onClick={() => handleOpenModal(b)} title="Edit" className="text-blue-500 text-lg">✏️</button>
                        <button onClick={() => handleDelete(b.id)} title="Delete" className="text-red-500 text-lg">🗑️</button>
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
              <h2 className="text-2xl font-bold text-primary mb-6">{editingId ? '✏️ Edit Bursary' : '➕ Add Bursary'}</h2>
              {error && <div className="mb-4 bg-red-50 text-red-700 px-4 py-2 rounded-lg text-sm">⚠️ {error}</div>}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">Title *</label>
                  <input required value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none" placeholder="e.g. Presidential Scholarship" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-1">Amount (numbers only) *</label>
                    <input required type="number" min="0" value={formData.amount} onChange={e => setFormData({ ...formData, amount: Number(e.target.value) })}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none" placeholder="2000000" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1">Currency</label>
                    <select value={formData.currency} onChange={e => setFormData({ ...formData, currency: e.target.value })}
                      aria-label="Currency" className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none">
                      <option>UGX</option><option>USD</option><option>GBP</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-1">Organization *</label>
                    <input required value={formData.organization} onChange={e => setFormData({ ...formData, organization: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none" placeholder="Ministry of Education" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1">Deadline *</label>
                    <input required type="date" value={formData.deadline} onChange={e => setFormData({ ...formData, deadline: e.target.value })}
                      aria-label="Deadline date" title="Application deadline" className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Contact Email *</label>
                  <input required type="email" value={formData.contact_email} onChange={e => setFormData({ ...formData, contact_email: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none" placeholder="contact@organization.ug" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Eligibility *</label>
                  <input required value={formData.eligibility} onChange={e => setFormData({ ...formData, eligibility: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none" placeholder="Who can apply?" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Description *</label>
                  <textarea required rows={3} value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none" placeholder="Describe the bursary..." />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Status</label>
                  <select value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value as any })}
                    aria-label="Bursary status" className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none">
                    <option value="open">Open</option>
                    <option value="closed">Closed</option>
                    <option value="suspended">Suspended</option>
                  </select>
                </div>
                <div className="flex gap-4 pt-4">
                  <button type="submit" disabled={saving}
                    className="flex-1 bg-primary text-white py-3 rounded-xl font-semibold disabled:opacity-60">
                    {saving ? '⏳ Saving...' : editingId ? 'Update Bursary' : 'Add to Database'}
                  </button>
                  <button type="button" onClick={() => setShowModal(false)}
                    className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold">Cancel</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
