'use client'

import { useState, useEffect } from 'react'
import HeroSection from '@/components/HeroSection'
import Section from '@/components/Section'

interface Paper {
  id: string
  subject: string
  level: string
  year: string
  examBody: string
  downloadUrl?: string
}

const defaultPapers: Paper[] = [
  { id: '1', subject: 'Mathematics', level: 'O-Level', year: '2024', examBody: 'UNEB', downloadUrl: '' },
  { id: '2', subject: 'English Language', level: 'O-Level', year: '2024', examBody: 'UNEB', downloadUrl: '' },
  { id: '3', subject: 'Physics', level: 'A-Level', year: '2023', examBody: 'UNEB', downloadUrl: '' },
  { id: '4', subject: 'Chemistry', level: 'O-Level', year: '2023', examBody: 'UNEB', downloadUrl: '' },
  { id: '5', subject: 'Biology', level: 'A-Level', year: '2022', examBody: 'UNEB', downloadUrl: '' },
  { id: '6', subject: 'History', level: 'O-Level', year: '2022', examBody: 'UNEB', downloadUrl: '' },
  { id: '7', subject: 'Geography', level: 'O-Level', year: '2024', examBody: 'UNEB', downloadUrl: '' },
  { id: '8', subject: 'Economics', level: 'A-Level', year: '2024', examBody: 'UNEB', downloadUrl: '' },
  { id: '9', subject: 'Computer Studies', level: 'O-Level', year: '2023', examBody: 'UNEB', downloadUrl: '' },
  { id: '10', subject: 'Agriculture', level: 'O-Level', year: '2022', examBody: 'UNEB', downloadUrl: '' },
  { id: '11', subject: 'Mathematics', level: 'Primary', year: '2024', examBody: 'UNEB - PLE', downloadUrl: '' },
  { id: '12', subject: 'English', level: 'Primary', year: '2024', examBody: 'UNEB - PLE', downloadUrl: '' },
]

const subjectIcons: Record<string, string> = {
  Mathematics: '🔢',
  'English Language': '📝',
  English: '📝',
  Physics: '⚡',
  Chemistry: '⚗️',
  Biology: '🧬',
  History: '🏛️',
  Geography: '🌍',
  Economics: '📈',
  'Computer Studies': '💻',
  Agriculture: '🌾',
}

export default function PastPapersPage() {
  const [papers, setPapers] = useState<Paper[]>(defaultPapers)
  const [selectedLevel, setSelectedLevel] = useState('all')
  const [selectedYear, setSelectedYear] = useState('all')
  const [selectedSubject, setSelectedSubject] = useState('all')
  const [loading, setLoading] = useState(false)

  const levels = ['all', 'Primary', 'O-Level', 'A-Level', 'Diploma']
  const years = ['all', '2024', '2023', '2022', '2021', '2020']
  const subjects = ['all', ...Array.from(new Set(papers.map((p) => p.subject))).sort()]

  useEffect(() => {
    const fetchPapers = async () => {
      setLoading(true)
      try {
        // In future, fetch from API
        // const res = await fetch('/api/papers')
      } catch {
        // Use defaults
      } finally {
        setLoading(false)
      }
    }
    fetchPapers()
  }, [])

  const filteredPapers = papers.filter((paper) => {
    const matchLevel = selectedLevel === 'all' || paper.level === selectedLevel
    const matchYear = selectedYear === 'all' || paper.year === selectedYear
    const matchSubject = selectedSubject === 'all' || paper.subject === selectedSubject
    return matchLevel && matchYear && matchSubject
  })

  const handleDownload = (paper: Paper) => {
    if (paper.downloadUrl && paper.downloadUrl.length > 0) {
      window.open(paper.downloadUrl, '_blank')
    } else {
      alert(`The ${paper.subject} ${paper.level} ${paper.year} paper will be available for download soon. Please check back later or contact us at papers@ugandaeducationbridge.ug`)
    }
  }

  return (
    <main>
      <HeroSection
        title="Past Papers Library"
        subtitle="Download exam papers and prepare for your exams"
        backgroundImage="/images/gallery/lib.jpg"
      />

      <Section title="Search Past Papers" subtitle="Browse UNEB examination papers by subject, level, and year">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div>
            <label className="block font-semibold mb-2 text-gray-700">Level</label>
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-secondary focus:outline-none"
              aria-label="Select education level"
            >
              {levels.map((level) => (
                <option key={level} value={level}>
                  {level === 'all' ? 'All Levels' : level}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-2 text-gray-700">Year</label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-secondary focus:outline-none"
              aria-label="Select year"
            >
              {years.map((year) => (
                <option key={year} value={year}>
                  {year === 'all' ? 'All Years' : year}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-2 text-gray-700">Subject</label>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-secondary focus:outline-none"
              aria-label="Select subject"
            >
              {subjects.map((subject) => (
                <option key={subject} value={subject}>
                  {subject === 'all' ? 'All Subjects' : subject}
                </option>
              ))}
            </select>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-8 text-gray-500">Loading papers...</div>
        ) : filteredPapers.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No papers found for the selected criteria.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredPapers.map((paper) => (
              <div key={paper.id} className="bg-white rounded-xl shadow hover:shadow-lg transition-shadow p-5">
                <div className="text-4xl text-center mb-3">
                  {subjectIcons[paper.subject] ?? '📄'}
                </div>
                <h3 className="font-bold text-gray-800 text-center">{paper.subject}</h3>
                <p className="text-center text-sm text-gray-500 mt-1">
                  {paper.level} • {paper.year}
                </p>
                <p className="text-center text-xs text-gray-400 mt-1">{paper.examBody}</p>
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => handleDownload(paper)}
                    className="flex-1 bg-primary text-white py-2 rounded-lg text-sm font-semibold hover:bg-opacity-90 transition-colors"
                  >
                    📥 Download
                  </button>
                </div>
                <div className="mt-2">
                  <span className={`text-xs px-2 py-1 rounded-full ${paper.downloadUrl ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {paper.downloadUrl ? '✅ Available' : '⏳ Coming Soon'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </Section>

      <Section title="Request a Past Paper" backgroundColor="bg-light">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-gray-700 text-lg mb-4">
            Can't find the paper you need? Request specific past papers and we will source them for you.
          </p>
          <a
            href="mailto:papers@ugandaeducationbridge.ug?subject=Past Paper Request"
            className="btn-primary inline-block"
          >
            Request a Paper
          </a>
        </div>
      </Section>
    </main>
  )
}
