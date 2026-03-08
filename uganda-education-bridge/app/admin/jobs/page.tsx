'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRealtime } from '@/hooks/useRealtime'

interface Job {
  id: string
  title: string
  company?: string
  location: string
  job_type?: 'full-time' | 'part-time' | 'contract'
  deadline: string
  description: string
  status?: 'active' | 'closed'
}

type JobFormData = {
  title: string
  company: string
  location: string
  job_type: 'full-time' | 'part-time' | 'contract'
  deadline: string
  description: string
  status: 'active' | 'closed'
}

const emptyForm: JobFormData = {
  title: '',
  company: '',
  location: '',
  job_type: 'full-time',
  deadline: '',
  description: '',
  status: 'active',
}

export default function AdminJobsPage() {
  const [jobs, setJobs] = useState<Job[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState<JobFormData>(emptyForm)
  const [searchQuery, setSearchQuery] = useState('')

  const fetchJobs = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_PHP_API_URL || 'http://localhost:8000'}/api/jobs`)
      if (res.ok) {
        const data = await res.json()
        setJobs(data || [])
      } else {
        const err = await res.json()
        setError(err.error || 'Failed to load jobs')
      }
    } catch {
      setError('Network error. Please check your PHP backend configuration.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchJobs()
  }, [])

  // Realtime subscription
  useRealtime('jobs', () => {
    fetchJobs()
  })

  const handleOpenModal = (job?: Job) => {
    if (job) {
      setEditingId(job.id)
      setFormData({
        title: job.title,
        company: job.company || '',
        location: job.location,
        job_type: job.job_type || 'full-time',
        deadline: job.deadline,
        description: job.description,
        status: job.status || 'active',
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
        res = await fetch(`${process.env.NEXT_PUBLIC_PHP_API_URL || 'http://localhost:8000'}/api/jobs?id=${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        })
      } else {
        res = await fetch(`${process.env.NEXT_PUBLIC_PHP_API_URL || 'http://localhost:8000'}/api/jobs`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        })
      }
      if (res.ok) {
        setSuccess(editingId ? 'Job updated!' : 'Job added successfully!')
        setShowModal(false)
        await fetchJobs()
        setTimeout(() => setSuccess(''), 3000)
      } else {
        const err = await res.json()
        setError(err.error || 'Failed to save job')
      }
    } catch {
      setError('Network error. Please check your PHP backend configuration.')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this job posting?')) return
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_PHP_API_URL || 'http://localhost:8000'}/api/jobs?id=${id}`, { method: 'DELETE' })
      if (res.ok) {
        setSuccess('Job deleted!')
        await fetchJobs()
        setTimeout(() => setSuccess(''), 3000)
      } else {
        const err = await res.json()
        setError(err.error || 'Failed to delete')
      }
    } catch {
      setError('Network error.')
    }
  }

  const filteredJobs = jobs.filter(j =>
    j.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (j.company || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
    j.location.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-bold text-primary mb-2 font-montserrat">💼 Jobs Management</h1>
        <p className="text-gray-600">Add, edit, delete job listings • Changes appear instantly on the public Jobs page</p>
      </motion.div>

      {success && <div className="bg-green-50 border border-green-300 text-green-700 px-4 py-3 rounded-xl">✅ {success}</div>}
      {error && <div className="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded-xl">⚠️ {error}</div>}

      <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col md:flex-row gap-4 items-end">
        <div className="flex-1">
          <label className="block text-sm font-semibold text-gray-700 mb-2">🔍 Search</label>
          <input
            placeholder="Search jobs..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-secondary focus:outline-none"
          />
        </div>
        <button onClick={fetchJobs} className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg font-semibold">🔄 Refresh</button>
        <motion.button
          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          onClick={() => handleOpenModal()}
          className="bg-primary text-white px-6 py-2 rounded-lg font-semibold"
        >
          ➕ Add Job
        </motion.button>
      </div>

      <div className={`flex items-center gap-2 text-sm px-4 py-2 rounded-lg ${loading ? 'bg-yellow-50 text-yellow-700' : error ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
        {loading ? '⏳ Connecting...' : error ? '🔴 Database issue' : `🟢 Connected • ${jobs.length} jobs`}
      </div>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-gray-500">⏳ Loading jobs...</div>
        ) : filteredJobs.length === 0 ? (
          <div className="p-12 text-center text-gray-500">{searchQuery ? 'No jobs match.' : 'No jobs yet. Click "Add Job" to start.'}</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="px-6 py-4 text-left">Title</th>
                  <th className="px-6 py-4 text-left">Company</th>
                  <th className="px-6 py-4 text-left">Type</th>
                  <th className="px-6 py-4 text-left">Deadline</th>
                  <th className="px-6 py-4 text-left">Status</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredJobs.map(j => (
                  <motion.tr key={j.id} whileHover={{ backgroundColor: '#f9fafb' }}>
                    <td className="px-6 py-4 font-semibold">{j.title}</td>
                    <td className="px-6 py-4 text-gray-600">{j.company || '—'}</td>
                    <td className="px-6 py-4"><span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs">{j.job_type || 'full-time'}</span></td>
                    <td className="px-6 py-4 text-gray-600">{j.deadline}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${j.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {j.status || 'active'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex justify-center gap-2">
                        <button onClick={() => handleOpenModal(j)} title="Edit" className="text-blue-500 text-lg">✏️</button>
                        <button onClick={() => handleDelete(j.id)} title="Delete" className="text-red-500 text-lg">🗑️</button>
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
              <h2 className="text-2xl font-bold text-primary mb-6">{editingId ? '✏️ Edit Job' : '➕ Add Job'}</h2>
              {error && <div className="mb-4 bg-red-50 text-red-700 px-4 py-2 rounded-lg text-sm">⚠️ {error}</div>}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">Job Title *</label>
                  <input required value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none" placeholder="e.g. Physics Teacher" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-1">Company / School *</label>
                    <input required value={formData.company} onChange={e => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none" placeholder="School or organization" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1">Location *</label>
                    <input required value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none" placeholder="e.g. Kampala" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-1">Job Type</label>
                    <select value={formData.job_type} onChange={e => setFormData({ ...formData, job_type: e.target.value as any })}
                      aria-label="Job type" className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none">
                      <option value="full-time">Full-time</option>
                      <option value="part-time">Part-time</option>
                      <option value="contract">Contract</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1">Deadline *</label>
                    <input required type="date" value={formData.deadline} onChange={e => setFormData({ ...formData, deadline: e.target.value })}
                      title="Application deadline" aria-label="Application deadline" className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Description *</label>
                  <textarea required rows={3} value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none" placeholder="Describe the job..." />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Status</label>
                  <select value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value as any })}
                    aria-label="Job status" className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none">
                    <option value="active">Active</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>
                <div className="flex gap-4 pt-4">
                  <button type="submit" disabled={saving} className="flex-1 bg-primary text-white py-3 rounded-xl font-semibold disabled:opacity-60">
                    {saving ? '⏳ Saving...' : editingId ? 'Update Job' : 'Add to Database'}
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
