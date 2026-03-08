'use client'

import { useState, useEffect } from 'react'
import HeroSection from '@/components/HeroSection'
import Section from '@/components/Section'
import Card from '@/components/Card'
import SearchBar from '@/components/SearchBar'
import { useRealtime } from '@/hooks/useRealtime'

interface Bursary {
  id?: string
  title: string
  sponsor: string
  amount: string
  deadline: string
  level: string
  description?: string
  applicationLink?: string
}

const defaultBursaries: Bursary[] = [
  {
    id: '1',
    title: 'Presidential Scholarship',
    sponsor: 'Government of Uganda',
    amount: 'UGX 5,000,000+',
    deadline: '2025-06-30',
    level: 'University',
    description: 'Full scholarship for outstanding O-Level and A-Level students proceeding to university.',
    applicationLink: 'https://moes.go.ug',
  },
  {
    id: '2',
    title: 'STEM Excellence Scholarship',
    sponsor: 'Ministry of Education',
    amount: 'UGX 2,000,000',
    deadline: '2025-05-31',
    level: 'Secondary',
    description: 'Supporting talented students pursuing Science, Technology, Engineering and Mathematics.',
    applicationLink: 'https://moes.go.ug',
  },
  {
    id: '3',
    title: 'Makerere University Grant',
    sponsor: 'Makerere University',
    amount: 'UGX 3,000,000',
    deadline: '2025-07-15',
    level: 'University',
    description: 'Merit-based grant for first-year students at Makerere University.',
    applicationLink: 'https://mak.ac.ug',
  },
  {
    id: '4',
    title: 'NGO Education Fund',
    sponsor: 'International Partners',
    amount: 'UGX 2,500,000',
    deadline: '2025-04-30',
    level: 'Secondary',
    description: 'Fund for students from underprivileged backgrounds in rural areas of Uganda.',
    applicationLink: '',
  },
  {
    id: '5',
    title: 'Technical Skills Bursary',
    sponsor: 'Uganda Industrial Development Fund',
    amount: 'UGX 1,500,000',
    deadline: '2025-05-15',
    level: 'Vocational',
    description: 'Supporting students enrolled in technical and vocational training institutes.',
    applicationLink: '',
  },
  {
    id: '6',
    title: 'Primary to Secondary Bridge Grant',
    sponsor: 'UNICEF Uganda',
    amount: 'UGX 800,000',
    deadline: '2025-03-31',
    level: 'Primary',
    description: 'Helping Primary 7 students transition to secondary school.',
    applicationLink: '',
  },
]

const levels = ['All', 'Primary', 'Secondary', 'Vocational', 'University']

export default function BursariesPage() {
  const [bursaries, setBursaries] = useState<Bursary[]>(defaultBursaries)
  const [filteredBursaries, setFilteredBursaries] = useState<Bursary[]>(defaultBursaries)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedLevel, setSelectedLevel] = useState('All')
  const [loading, setLoading] = useState(false)

  const fetchBursaries = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/bursaries')
      if (res.ok) {
        const data = await res.json()
        if (data && data.length > 0) {
          setBursaries(data)
          setFilteredBursaries(data)
        }
      }
    } catch {
      // Use defaults
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBursaries()
  }, [])

  // Realtime: auto-refresh when admin adds/edits bursaries
  useRealtime('bursaries', () => {
    fetchBursaries()
  })

  useEffect(() => {
    const results = bursaries.filter((b) => {
      const matchSearch =
        !searchQuery ||
        b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.sponsor.toLowerCase().includes(searchQuery.toLowerCase())
      const matchLevel = selectedLevel === 'All' || b.level === selectedLevel
      return matchSearch && matchLevel
    })
    setFilteredBursaries(results)
  }, [searchQuery, selectedLevel, bursaries])

  return (
    <main>
      <HeroSection
        title="Bursaries & Scholarships"
        subtitle="Find funding opportunities for your education"
        backgroundImage="/images/gallery/student3.jpg"
      />

      <Section title="Search Bursaries" subtitle="Discover available scholarships and grants">
        <SearchBar
          placeholder="Search by bursary name or sponsor..."
          onSearch={setSearchQuery}
        />

        <div className="flex gap-2 flex-wrap justify-center my-6">
          {levels.map((level) => (
            <button
              key={level}
              onClick={() => setSelectedLevel(level)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedLevel === level
                  ? 'bg-primary text-white'
                  : 'bg-gray-200 text-primary hover:bg-gray-300'
              }`}
            >
              {level}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-8 text-gray-500">Loading bursaries...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
            {filteredBursaries.map((bursary, idx) => (
              <Card
                key={bursary.id ?? idx}
                title={bursary.title}
                subtitle={bursary.sponsor}
                badge={`Deadline: ${bursary.deadline}`}
                badgeColor="bg-accent"
                description={bursary.description}
                actions={[
                  {
                    text: '📝 Apply Now',
                    href: bursary.applicationLink
                      ? bursary.applicationLink
                      : `mailto:bursaries@ugandaeducationbridge.ug?subject=Bursary Application: ${encodeURIComponent(bursary.title)}`,
                    style: 'primary',
                  },
                ]}
              />
            ))}
          </div>
        )}

        {!loading && filteredBursaries.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No bursaries found matching your criteria.
          </div>
        )}
      </Section>

      <Section title="How to Apply" backgroundColor="bg-light">
        <div className="max-w-3xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { step: '1', title: 'Search', desc: 'Browse available bursaries and scholarships matching your level and needs.' },
              { step: '2', title: 'Prepare', desc: 'Gather required documents: academic transcripts, identification, and recommendation letters.' },
              { step: '3', title: 'Apply', desc: 'Click "Apply Now" on your chosen bursary and follow the application process.' },
            ].map((s) => (
              <div key={s.step} className="text-center p-6 bg-white rounded-xl shadow">
                <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {s.step}
                </div>
                <h3 className="font-bold text-lg mb-2">{s.title}</h3>
                <p className="text-gray-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </main>
  )
}
