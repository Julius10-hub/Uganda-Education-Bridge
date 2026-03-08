'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

interface Paper {
  id: string
  level: string
  subject: string
  year: string
  examBody: string
  uploadedDate: string
  downloads: number
}

export default function PapersManagementPage() {
  const [papers, setPapers] = useState<Paper[]>([
    { id: '1', level: 'Secondary', subject: 'Mathematics', year: '2023', examBody: 'UNEB', uploadedDate: '2024-01-15', downloads: 342 },
    { id: '2', level: 'Secondary', subject: 'English', year: '2023', examBody: 'UNEB', uploadedDate: '2024-01-20', downloads: 215 },
    { id: '3', level: 'Primary', subject: 'Science', year: '2023', examBody: 'Ministry', uploadedDate: '2024-02-01', downloads: 189 },
  ])

  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({ level: 'Secondary', subject: '', year: '', examBody: 'UNEB' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setPapers([...papers, { ...formData, id: Date.now().toString(), uploadedDate: new Date().toISOString().split('T')[0], downloads: 0 }])
    setShowModal(false)
    setFormData({ level: 'Secondary', subject: '', year: '', examBody: 'UNEB' })
  }

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-bold text-primary mb-2 font-montserrat">📚 Past Papers Management (E-Library)</h1>
        <p className="text-gray-600">Upload • Edit • Delete past papers • PDF File Management • Track Downloads</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <div className="text-xl font-semibold text-primary">📊 Total Papers: {papers.length}</div>
          <motion.button whileHover={{ scale: 1.05 }} onClick={() => setShowModal(true)} className="bg-primary text-white px-6 py-2 rounded-lg font-semibold">
            📤 Upload Paper
          </motion.button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-primary text-white">
              <tr>
                <th className="px-6 py-4 text-left">Subject</th>
                <th className="px-6 py-4 text-left">Level</th>
                <th className="px-6 py-4 text-left">Year</th>
                <th className="px-6 py-4 text-left">Exam Body</th>
                <th className="px-6 py-4 text-left">📊 Downloads</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {papers.map((paper) => (
                <motion.tr key={paper.id} whileHover={{ backgroundColor: '#f3f4f6' }} className="border-b hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-gray-800">{paper.subject}</td>
                  <td className="px-6 py-4">
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded text-sm font-medium">{paper.level}</span>
                  </td>
                  <td className="px-6 py-4 font-semibold">{paper.year}</td>
                  <td className="px-6 py-4">{paper.examBody}</td>
                  <td className="px-6 py-4 font-semibold text-blue-600">📊 {paper.downloads}</td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex justify-center gap-2">
                      <motion.button whileHover={{ scale: 1.1 }} className="text-blue-500 text-lg px-2 py-1 hover:bg-blue-50 rounded">✏️</motion.button>
                      <motion.button whileHover={{ scale: 1.1 }} className="text-red-500 text-lg px-2 py-1 hover:bg-red-50 rounded">🗑️</motion.button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {showModal && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-white rounded-2xl p-8 max-w-2xl w-full">
            <h2 className="text-2xl font-bold text-primary mb-6">📤 Upload Past Paper</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Level</label>
                  <select value={formData.level} onChange={(e) => setFormData({ ...formData, level: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                    <option value="Primary">Primary</option>
                    <option value="Secondary">Secondary</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Subject *</label>
                  <input type="text" placeholder="e.g., Mathematics" value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg" required />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Year</label>
                  <input type="text" placeholder="e.g., 2023" value={formData.year} onChange={(e) => setFormData({ ...formData, year: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Exam Body</label>
                  <select value={formData.examBody} onChange={(e) => setFormData({ ...formData, examBody: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                    <option value="UNEB">UNEB</option>
                    <option value="Ministry">Ministry</option>
                    <option value="School">School</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Upload PDF File</label>
                <input type="file" accept=".pdf" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
              </div>
              <div className="flex gap-4 justify-end">
                <button type="button" onClick={() => setShowModal(false)} className="px-6 py-2 border border-gray-300 rounded-lg font-semibold">Cancel</button>
                <button type="submit" className="px-6 py-2 bg-primary text-white rounded-lg font-semibold">Upload Paper</button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}

