'use client'

import { useState, useEffect } from 'react'
import HeroSection from '@/components/HeroSection'
import Section from '@/components/Section'
import SearchBar from '@/components/SearchBar'

interface Agent {
  id: string
  name: string
  title: string
  location: string
  phone: string
  description: string
  services: string[]
  status: string
  image?: string
}

const defaultAgents: Agent[] = [
  {
    id: '1',
    name: 'John Muwonge',
    title: 'Education Consultant',
    location: 'Kampala',
    phone: '+256 701 234567',
    description: 'Specializing in university placements and scholarship applications. Over 10 years of experience guiding students.',
    services: ['University Placement', 'Scholarship Guidance', 'Career Counseling'],
    status: 'approved',
    image: '/images/gallery/agent2.jpg',
  },
  {
    id: '2',
    name: 'Sarah Namulondo',
    title: 'School Advisor',
    location: 'Masaka',
    phone: '+256 702 345678',
    description: 'Expert in secondary school selection and A-Level subject combinations. Helping students make the right educational choices.',
    services: ['School Selection', 'Subject Guidance', 'Academic Coaching'],
    status: 'approved',
    image: '/images/gallery/agents.jpg',
  },
  {
    id: '3',
    name: 'David Okello',
    title: 'Career Coach',
    location: 'Jinja',
    phone: '+256 703 456789',
    description: 'Career guidance, mentoring, and skills development for young professionals entering the job market.',
    services: ['Career Guidance', 'CV Writing', 'Interview Coaching'],
    status: 'approved',
    image: '/images/gallery/agent2.jpg',
  },
  {
    id: '4',
    name: 'Grace Namakula',
    title: 'Bursary Expert',
    location: 'Kampala',
    phone: '+256 704 567890',
    description: 'Helping students find and apply for scholarships and bursaries from local and international organizations.',
    services: ['Scholarship Research', 'Bursary Applications', 'Financial Planning'],
    status: 'approved',
    image: '/images/gallery/agents.jpg',
  },
]

export default function AgentsPage() {
  const [agents, setAgents] = useState<Agent[]>(defaultAgents)
  const [filteredAgents, setFilteredAgents] = useState<Agent[]>(defaultAgents)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedLocation, setSelectedLocation] = useState('All')
  const [loading, setLoading] = useState(false)

  const locations = ['All', 'Kampala', 'Masaka', 'Jinja', 'Entebbe', 'Mbarara']

  useEffect(() => {
    const filtered = agents.filter((a) => {
      const matchSearch =
        !searchQuery ||
        a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.description.toLowerCase().includes(searchQuery.toLowerCase())
      const matchLocation = selectedLocation === 'All' || a.location === selectedLocation
      return matchSearch && matchLocation && a.status === 'approved'
    })
    setFilteredAgents(filtered)
  }, [searchQuery, selectedLocation, agents])

  return (
    <main>
      <HeroSection
        title="Education Agents & Professionals"
        subtitle="Connect with education experts near you"
        backgroundImage="/images/gallery/agents.jpg"
      />

      <Section title="Our Agents" subtitle="Find experienced professionals in your area">
        <SearchBar
          placeholder="Search by name, specialty, or keywords..."
          onSearch={setSearchQuery}
        />

        <div className="flex gap-2 flex-wrap justify-center my-6">
          {locations.map((loc) => (
            <button
              key={loc}
              onClick={() => setSelectedLocation(loc)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedLocation === loc
                  ? 'bg-primary text-white'
                  : 'bg-gray-200 text-primary hover:bg-gray-300'
              }`}
            >
              {loc}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-8">Loading agents...</div>
        ) : filteredAgents.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p className="text-xl">No agents found for selected criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredAgents.map((agent) => (
              <div key={agent.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="flex gap-4 p-6">
                  <div className="w-20 h-20 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
                    {agent.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={agent.image} alt={agent.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-3xl">👤</div>
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-primary">{agent.name}</h3>
                    <p className="text-secondary font-semibold">{agent.title}</p>
                    <p className="text-gray-500 text-sm">📍 {agent.location}</p>
                    <p className="text-gray-600 mt-2 text-sm">{agent.description}</p>
                    <div className="flex flex-wrap gap-1 mt-3">
                      {agent.services.map((svc) => (
                        <span key={svc} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                          {svc}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="px-6 pb-6 flex gap-3">
                  <a
                    href={`tel:${agent.phone.replace(/\s/g, '')}`}
                    className="flex-1 text-center bg-primary text-white py-2 rounded-lg font-semibold hover:bg-opacity-90 transition-colors text-sm"
                  >
                    📞 Call Agent
                  </a>
                  <a
                    href={`mailto:agents@ugandaeducationbridge.ug?subject=Inquiry about ${encodeURIComponent(agent.name)}`}
                    className="flex-1 text-center border-2 border-primary text-primary py-2 rounded-lg font-semibold hover:bg-primary hover:text-white transition-colors text-sm"
                  >
                    ✉️ Email Agent
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </Section>

      <Section title="Become a Registered Agent" backgroundColor="bg-light">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-gray-700 text-lg mb-4">
            Are you an education professional? Register as an agent on Uganda Education Bridge to connect with students and schools.
          </p>
          <a
            href="mailto:agents@ugandaeducationbridge.ug?subject=Agent Registration"
            className="btn-primary inline-block"
          >
            Register as an Agent
          </a>
        </div>
      </Section>
    </main>
  )
}
