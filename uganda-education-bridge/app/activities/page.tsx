'use client'

import { useState, useEffect } from 'react'
import HeroSection from '@/components/HeroSection'
import Section from '@/components/Section'
import Card from '@/components/Card'
import { useRealtime } from '@/hooks/useRealtime'

interface Activity {
  id: string
  title: string
  date: string
  month: string
  location: string
  description: string
  category: string
  image?: string
}

const defaultActivities: Activity[] = [
  {
    id: '1',
    title: 'Annual School Sports Day',
    date: '2025-03-15',
    month: 'March',
    location: 'Kampala',
    description: 'Major athletics and sports competition across all schools.',
    category: 'School Activities',
    image: '/images/gallery/activity.jpg',
  },
  {
    id: '2',
    title: 'National Science Fair',
    date: '2025-03-10',
    month: 'March',
    location: 'Entebbe',
    description: 'Display of innovative science projects by students.',
    category: 'Competitions',
    image: '/images/gallery/it 1.jpg',
  },
  {
    id: '3',
    title: 'Education Conference 2025',
    date: '2025-04-20',
    month: 'April',
    location: 'Kampala',
    description: 'Annual conference for educators and administrators.',
    category: 'Workshops',
    image: '/images/gallery/student1.jpg',
  },
  {
    id: '4',
    title: 'Inter-School Debate Championship',
    date: '2025-04-15',
    month: 'April',
    location: 'Masaka',
    description: 'Inter-school debate competition for secondary students.',
    category: 'Competitions',
    image: '/images/gallery/student2.jpg',
  },
  {
    id: '5',
    title: 'STEM Workshop for Girls',
    date: '2025-05-05',
    month: 'May',
    location: 'Jinja',
    description: 'Empowering girls in Science, Technology, Engineering and Mathematics.',
    category: 'Workshops',
    image: '/images/gallery/student4.jpg',
  },
  {
    id: '6',
    title: 'Uganda Education Bridge Expo',
    date: '2025-05-20',
    month: 'May',
    location: 'Kampala',
    description: 'Annual education expo connecting schools, students and employers.',
    category: 'Education Bridge Events',
    image: '/images/gallery/img.jpg',
  },
]

const categories = ['All', 'School Activities', 'Competitions', 'Workshops', 'Education Bridge Events']
const months = ['All', 'March', 'April', 'May', 'June', 'July', 'August']

export default function ActivitiesPage() {
  const [activities, setActivities] = useState<Activity[]>(defaultActivities)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedMonth, setSelectedMonth] = useState('All')
  const [loading, setLoading] = useState(false)

  const fetchActivities = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/activities')
      if (res.ok) {
        const data = await res.json()
        if (data && data.length > 0) {
          setActivities(data)
        }
      }
    } catch {
      // Use default data
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchActivities()
  }, [])

  // Realtime: auto-refresh when admin adds/edits activities
  useRealtime('activities', () => {
    fetchActivities()
  })

  const filtered = activities.filter((a) => {
    const matchCat = selectedCategory === 'All' || a.category === selectedCategory
    const matchMonth = selectedMonth === 'All' || a.month === selectedMonth
    return matchCat && matchMonth
  })

  return (
    <main>
      <HeroSection
        title="Activities & Events"
        subtitle="Discover educational events happening across Uganda"
        backgroundImage="/images/gallery/activity.jpg"
      />

      <Section title="Upcoming Events" subtitle="Browse events by category or month">
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
            <div className="flex gap-2 flex-wrap">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedCategory === cat
                      ? 'bg-primary text-white'
                      : 'bg-gray-200 text-primary hover:bg-gray-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="flex-1">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Month</label>
            <div className="flex gap-2 flex-wrap">
              {months.map((month) => (
                <button
                  key={month}
                  onClick={() => setSelectedMonth(month)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedMonth === month
                      ? 'bg-secondary text-primary'
                      : 'bg-gray-200 text-primary hover:bg-gray-300'
                  }`}
                >
                  {month}
                </button>
              ))}
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-8 text-gray-500">Loading events...</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p className="text-xl">No events found for selected filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((activity) => (
              <Card
                key={activity.id}
                title={activity.title}
                subtitle={`📅 ${activity.date} • 📍 ${activity.location}`}
                location={activity.location}
                image={activity.image}
                description={activity.description}
                badge={activity.category}
                badgeColor="bg-accent"
                actions={[
                  {
                    text: 'Register',
                    href: `mailto:events@ugandaeducationbridge.ug?subject=Registration for ${encodeURIComponent(activity.title)}`,
                    style: 'primary',
                  },
                  { text: 'Details', href: '/about#contact', style: 'secondary' },
                ]}
              />
            ))}
          </div>
        )}
      </Section>

      <Section title="Host an Event" backgroundColor="bg-light">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-gray-700 text-lg mb-4">
            Are you organizing an educational event or activity? List it on Uganda Education Bridge to reach thousands of students and educators.
          </p>
          <a
            href="mailto:events@ugandaeducationbridge.ug"
            className="btn-primary inline-block"
          >
            Submit Your Event
          </a>
        </div>
      </Section>
    </main>
  )
}
