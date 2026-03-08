'use client'

import { useState, useEffect } from 'react'
import HeroSection from '@/components/HeroSection'
import Section from '@/components/Section'
import Card from '@/components/Card'
import SearchBar from '@/components/SearchBar'
import { useRealtime } from '@/hooks/useRealtime'

interface Job {
  id: string
  title: string
  organization: string
  location: string
  category: string
  deadline: string
  description: string
  status: string
}

const defaultJobs: Job[] = [
  {
    id: '1',
    title: 'Mathematics Teacher',
    organization: 'Kampala High School',
    location: 'Kampala',
    category: 'Teaching',
    deadline: '2024-12-31',
    description: 'We are seeking a qualified Mathematics teacher for S1-S6 students.',
    status: 'active',
  },
  {
    id: '2',
    title: 'School Administrator',
    organization: "St. Henry's College",
    location: 'Masaka',
    category: 'Administration',
    deadline: '2024-12-15',
    description: 'Experienced school administrator to manage daily operations.',
    status: 'active',
  },
  {
    id: '3',
    title: 'IT Coordinator',
    organization: 'Nairobi School Uganda',
    location: 'Entebbe',
    category: 'Technical',
    deadline: '2024-12-20',
    description: 'Manage IT infrastructure and digital learning resources.',
    status: 'active',
  },
  {
    id: '4',
    title: 'Guidance Counselor',
    organization: 'Elite Academy',
    location: 'Jinja',
    category: 'Support Staff',
    deadline: '2025-01-10',
    description: 'Provide career and academic guidance to students.',
    status: 'active',
  },
  {
    id: '5',
    title: 'Physics Teacher',
    organization: 'Makerere College School',
    location: 'Kampala',
    category: 'Teaching',
    deadline: '2025-01-15',
    description: 'Senior physics teacher for A-Level students.',
    status: 'active',
  },
  {
    id: '6',
    title: 'Library Manager',
    organization: 'St. Mary\'s College Kisubi',
    location: 'Wakiso',
    category: 'Support Staff',
    deadline: '2024-12-28',
    description: 'Manage school library and e-learning resources.',
    status: 'active',
  },
]

const categories = ['All', 'Teaching', 'Administration', 'Technical', 'Support Staff', 'Other']

export default function JobsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [jobs, setJobs] = useState<Job[]>(defaultJobs)
  const [loading, setLoading] = useState(false)

  const fetchJobs = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/jobs')
      if (res.ok) {
        const data = await res.json()
        if (data && data.length > 0) {
          setJobs(data)
        }
      }
    } catch {
      // Use defaults
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchJobs()
  }, [])

  // Realtime: auto-refresh when admin adds/edits jobs
  useRealtime('jobs', () => {
    fetchJobs()
  })

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.organization.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.location.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || job.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <main>
      <HeroSection
        title="Job Opportunities"
        subtitle="Find your next career in the education sector"
        backgroundImage="/images/gallery/tec 2.jpg"
      />

      <Section title="Browse Jobs" subtitle="Find education sector jobs matching your skills">
        <SearchBar
          placeholder="Search by job title, organization, or location..."
          onSearch={setSearchQuery}
        />

        <div className="flex gap-2 flex-wrap justify-center my-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedCategory === cat
                  ? 'bg-primary text-white'
                  : 'bg-gray-200 text-primary hover:bg-gray-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-8 text-gray-500">Loading jobs...</div>
        ) : filteredJobs.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p className="text-xl">No jobs found matching your criteria.</p>
            <p className="mt-2">Try adjusting your search or filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredJobs.map((job) => (
              <Card
                key={job.id}
                title={job.title}
                subtitle={job.organization}
                location={job.location}
                description={job.description}
                badge={job.category}
                badgeColor="bg-accent"
                actions={[
                  {
                    text: 'Apply Now',
                    href: `mailto:jobs@ugandaeducationbridge.ug?subject=Application for ${encodeURIComponent(job.title)} at ${encodeURIComponent(job.organization)}`,
                    style: 'primary',
                  },
                  { text: 'Save', href: '#save', style: 'secondary' },
                ]}
              />
            ))}
          </div>
        )}

        <div className="mt-8 p-6 bg-blue-50 rounded-xl text-center">
          <p className="text-gray-700 font-semibold">Are you a school looking to hire?</p>
          <p className="text-gray-600 mt-1">Contact us to post your job listings on Uganda Education Bridge.</p>
          <a
            href="mailto:admin@ugandaeducationbridge.ug"
            className="inline-block mt-4 btn-primary"
          >
            Post a Job
          </a>
        </div>
      </Section>
    </main>
  )
}
