'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

interface Agent {
  id: string
  name: string
  location: string
  services: string
  phone: string
  status: 'approved' | 'pending' | 'rejected'
}

export default function AdminAgentsPage() {
  const [agents, setAgents] = useState<Agent[]>([
    { id: '1', name: 'John Ssemmanda', location: 'Kampala', services: 'Educational Consulting', phone: '+256700000001', status: 'approved' },
    { id: '2', name: 'Jane Nakamatte', location: 'Entebbe', services: 'School Placement', phone: '+256700000002', status: 'pending' },
    { id: '3', name: 'David Okello', location: 'Jinja', services: 'Career Coaching', phone: '+256700000003', status: 'pending' },
    { id: '4', name: 'Grace Namakula', location: 'Kampala', services: 'Bursary Guidance', phone: '+256700000004', status: 'approved' },
  ])

  const handleApprove = (id: string) => {
    setAgents(agents.map(a => a.id === id ? { ...a, status: 'approved' } : a))
  }

  const handleReject = (id: string) => {
    setAgents(agents.map(a => a.id === id ? { ...a, status: 'rejected' } : a))
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this agent?')) {
      setAgents(agents.filter(a => a.id !== id))
    }
  }

  const counts = {
    total: agents.length,
    approved: agents.filter(a => a.status === 'approved').length,
    pending: agents.filter(a => a.status === 'pending').length,
    rejected: agents.filter(a => a.status === 'rejected').length,
  }

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-bold text-primary mb-2 font-montserrat">👨‍💼 Agents Monitoring</h1>
        <p className="text-gray-600">View, Approve, or Reject agent registrations • Manage agent information</p>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total', value: counts.total, color: 'bg-blue-100 text-blue-700' },
          { label: 'Approved', value: counts.approved, color: 'bg-green-100 text-green-700' },
          { label: 'Pending', value: counts.pending, color: 'bg-yellow-100 text-yellow-700' },
          { label: 'Rejected', value: counts.rejected, color: 'bg-red-100 text-red-700' },
        ].map((s) => (
          <div key={s.label} className={`${s.color} rounded-xl p-4 text-center`}>
            <p className="text-2xl font-bold">{s.value}</p>
            <p className="text-sm font-semibold">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Agents Table */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-primary text-white">
              <tr>
                <th className="px-6 py-4 text-left">Agent Name</th>
                <th className="px-6 py-4 text-left">Location</th>
                <th className="px-6 py-4 text-left">Services</th>
                <th className="px-6 py-4 text-left">Phone</th>
                <th className="px-6 py-4 text-left">Status</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {agents.map((agent) => (
                <motion.tr key={agent.id} whileHover={{ backgroundColor: '#f3f4f6' }} className="transition-colors">
                  <td className="px-6 py-4 font-semibold">{agent.name}</td>
                  <td className="px-6 py-4">{agent.location}</td>
                  <td className="px-6 py-4">{agent.services}</td>
                  <td className="px-6 py-4">{agent.phone}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      agent.status === 'approved' ? 'bg-green-100 text-green-700' :
                      agent.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {agent.status.charAt(0).toUpperCase() + agent.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex justify-center gap-2">
                      {agent.status === 'pending' && (
                        <>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            onClick={() => handleApprove(agent.id)}
                            title="Approve"
                            className="text-green-500 text-lg"
                          >✅</motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            onClick={() => handleReject(agent.id)}
                            title="Reject"
                            className="text-red-500 text-lg"
                          >❌</motion.button>
                        </>
                      )}
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        onClick={() => handleDelete(agent.id)}
                        title="Delete"
                        className="text-gray-400 hover:text-red-500 text-lg"
                      >🗑️</motion.button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  )
}
