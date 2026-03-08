'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

interface Suggestion {
  id: string
  name: string
  email: string
  message: string
  date: string
  status: 'new' | 'reviewed' | 'resolved'
}

export default function SuggestionBoxPage() {
  const [suggestions, setSuggestions] = useState<Suggestion[]>([
    { id: '1', name: 'Peter', email: 'peter@example.com', message: 'Please add more schools in Western region', date: '2026-03-08', status: 'new' },
    { id: '2', name: 'Sarah', email: 'sarah@example.com', message: 'Great platform! Suggestion: Add a mobile app', date: '2026-03-07', status: 'reviewed' },
  ])

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-bold text-primary mb-2 font-montserrat">💬 Suggestion Box Monitoring</h1>
        <p className="text-gray-600">View Feedback • Respond to Users • Track Resolution Status</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
        {suggestions.map((suggestion) => (
          <motion.div key={suggestion.id} whileHover={{ scale: 1.01 }} className="bg-white border-2 border-gray-200 rounded-lg p-6">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="text-lg font-bold text-primary">{suggestion.name}</h3>
                <p className="text-gray-600 text-sm">{suggestion.email}</p>
                <p className="text-gray-700 mt-2">{suggestion.message}</p>
                <p className="text-gray-500 text-sm mt-2">📅 {suggestion.date}</p>
              </div>
              <div className="flex gap-2 ml-4">
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  suggestion.status === 'new' ? 'bg-red-100 text-red-700' :
                  suggestion.status === 'reviewed' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-green-100 text-green-700'
                }`}>
                  {suggestion.status.toUpperCase()}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
