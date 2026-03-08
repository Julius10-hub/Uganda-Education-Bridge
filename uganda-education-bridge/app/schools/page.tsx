'use client'

import { useState, useEffect } from 'react'
import HeroSection from '@/components/HeroSection'
import Section from '@/components/Section'
import { motion, AnimatePresence } from 'framer-motion'
import { useRealtime } from '@/hooks/useRealtime'

interface School {
  id?: number
  name: string
  category: string
  district: string
  rating: number
  image?: string
  description?: string
  phone?: string
  email?: string
  address?: string
  founded?: string
  students?: string
  facilities?: string[]
}

// School categories including Kindergarten and Tahfidh
const SCHOOL_CATEGORIES = [
  'All Categories',
  'Kindergarten',
  'Primary',
  'Secondary',
  'University',
  'Vocational',
  'Tahfidh',
]

// Mock data for demo purposes with real gallery images and more details
const getMockSchools = (): School[] => [
  { 
    id: 1, 
    name: 'Kampala High School', 
    category: 'Secondary', 
    district: 'Kampala', 
    rating: 4.8, 
    image: '/images/gallery/pri 1.jpg', 
    description: 'Premier secondary school in Uganda\'s capital city offering quality education.',
    phone: '+256-414-123456',
    email: 'info@kampalahigh.edu.ug',
    address: 'Kampala Road, Kampala',
    founded: '1954',
    students: '1,200',
    facilities: ['Library', 'Science Lab', 'Sports Field', 'Computer Lab']
  },
  { 
    id: 2, 
    name: 'St. Henry\'s College Kitovu', 
    category: 'Secondary', 
    district: 'Masaka', 
    rating: 4.6, 
    image: '/images/gallery/sec 2.jpg', 
    description: 'Renowned Catholic secondary school with excellent academic standards.',
    phone: '+256-761-234567',
    email: 'admin@shckitovu.sc.ug',
    address: 'Kitovu, Masaka',
    founded: '1925',
    students: '800',
    facilities: ['Chapel', 'Library', 'Sports Ground', 'Science Labs']
  },
  { 
    id: 3, 
    name: 'Nairobi School Uganda', 
    category: 'Primary', 
    district: 'Entebbe', 
    rating: 4.7, 
    image: '/images/gallery/pri 2.jpg', 
    description: 'Leading primary school in Central Uganda with modern curriculum.',
    phone: '+256-412-345678',
    email: 'info@nairobischool.ac.ug',
    address: 'Entebbe Road, Entebbe',
    founded: '1980',
    students: '650',
    facilities: ['Swimming Pool', 'Playground', 'Music Room', 'Library']
  },
  { 
    id: 4, 
    name: 'Makerere University', 
    category: 'University', 
    district: 'Kampala', 
    rating: 4.9, 
    image: '/images/gallery/uni 1.jpg', 
    description: 'Uganda\'s largest and oldest university offering diverse programs.',
    phone: '+256-414-532000',
    email: 'vc@mak.ac.ug',
    address: 'Makerere Hill Road, Kampala',
    founded: '1922',
    students: '35,000',
    facilities: ['Libraries', 'Research Labs', 'Sports Complex', 'Medical Center']
  },
  { 
    id: 5, 
    name: 'Uganda Martyrs School', 
    category: 'Secondary', 
    district: 'Namugongo', 
    rating: 4.5, 
    image: '/images/gallery/sec 3.jpg', 
    description: 'Premier girls\' secondary school with strong academic performance.',
    phone: '+256-414-456789',
    email: 'info@umskm.ac.ug',
    address: 'Namugongo, Wakiso',
    founded: '1995',
    students: '900',
    facilities: ['Science Lab', 'Library', 'Netball Court', 'Music Room']
  },
  { 
    id: 6, 
    name: 'King\'s College Budo', 
    category: 'Secondary', 
    district: 'Wakiso', 
    rating: 4.8, 
    image: '/images/gallery/sec 4.jpg', 
    description: 'Historic boys\' boarding school with excellence in academics and sports.',
    phone: '+256-414-567890',
    email: 'office@kingscollegebudo.sc.ug',
    address: 'Budo, Wakiso',
    founded: '1906',
    students: '1,100',
    facilities: ['Museum', 'Sports Field', 'Science Labs', 'Library']
  },
  { 
    id: 7, 
    name: 'Sunrise Kindergarten', 
    category: 'Kindergarten', 
    district: 'Kampala', 
    rating: 4.9, 
    image: '/images/gallery/kid.jpg', 
    description: 'Leading early childhood education center with play-based learning.',
    phone: '+256-414-111222',
    email: 'info@sunrise.edu.ug',
    address: 'Najjanankumbi, Kampala',
    founded: '2010',
    students: '150',
    facilities: ['Play Area', 'Art Room', 'Music Corner', 'Garden']
  },
  { 
    id: 8, 
    name: 'Little Stars Kindergarten', 
    category: 'Kindergarten', 
    district: 'Wakiso', 
    rating: 4.7, 
    image: '/images/gallery/kid 2.jpg', 
    description: 'Nurturing environment for young learners aged 2-6 years.',
    phone: '+256-414-222333',
    email: 'hello@littlestars.ug',
    address: 'Kisaasi, Wakiso',
    founded: '2015',
    students: '120',
    facilities: ['Playground', 'Indoor Games', 'Story Corner', 'Art Studio']
  },
  { 
    id: 9, 
    name: 'Al-Hidaayah Tahfidh Academy', 
    category: 'Tahfidh', 
    district: 'Kampala', 
    rating: 4.8, 
    image: '/images/gallery/ishamic.jpg', 
    description: 'Islamic school specializing in Quran memorization with modern education.',
    phone: '+256-414-333444',
    email: 'admissions@alhidaayah.org',
    address: 'Kibuli, Kampala',
    founded: '2005',
    students: '300',
    facilities: ['Quran Library', 'Prayer Hall', 'Islamic Studies Lab', 'Sports Field']
  },
  { 
    id: 10, 
    name: 'Al-Noor Tahfidh School', 
    category: 'Tahfidh', 
    district: 'Jinja', 
    rating: 4.6, 
    image: '/images/gallery/ishamic 1.jpg', 
    description: 'Quran memorization and Islamic studies in Jinja region.',
    phone: '+256-434-444555',
    email: 'info@alnoor-tahfidh.org',
    address: 'Jinja Town, Jinja',
    founded: '2008',
    students: '250',
    facilities: ['Quran Center', 'Arabic Lab', 'Sports Ground', 'Library']
  },
  { 
    id: 11, 
    name: 'Uganda Technical College', 
    category: 'Vocational', 
    district: 'Kampala', 
    rating: 4.5, 
    image: '/images/gallery/tec 1.jpg', 
    description: 'Technical and vocational training for practical skills.',
    phone: '+256-414-555666',
    email: 'admissions@utc.ac.ug',
    address: 'Lira Road, Kampala',
    founded: '1968',
    students: '2,500',
    facilities: ['Workshops', 'Computer Labs', 'Automotive Lab', 'Engineering Workshop']
  },
  { 
    id: 12, 
    name: 'St. Joseph\'s Vocational Institute', 
    category: 'Vocational', 
    district: 'Mbarara', 
    rating: 4.4, 
    image: '/images/gallery/tec 2.jpg', 
    description: 'Hands-on vocational training in Mbarara region.',
    phone: '+256-485-666777',
    email: 'info@sjvi.ac.ug',
    address: 'Mbarara Town, Mbarara',
    founded: '1985',
    students: '600',
    facilities: ['Tailoring Workshop', 'Carpentry Shop', 'Metal Works', 'Computer Lab']
  },
]

export default function SchoolsPage() {
  const [schools, setSchools] = useState<School[]>([])
  const [filteredSchools, setFilteredSchools] = useState<School[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('All Categories')
  const [searchQuery, setSearchQuery] = useState('')
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null)

  useEffect(() => {
    fetchSchools()
  }, [])

  const fetchSchools = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/schools')
      if (res.ok) {
        const data = await res.json()
        if (data && data.length > 0) {
          setSchools(data)
          setFilteredSchools(data)
        } else {
          // Fallback to mock data if no DB data
          setSchools(getMockSchools())
          setFilteredSchools(getMockSchools())
        }
      } else {
        setSchools(getMockSchools())
        setFilteredSchools(getMockSchools())
      }
    } catch {
      // Use mock data on error
      setSchools(getMockSchools())
      setFilteredSchools(getMockSchools())
    } finally {
      setLoading(false)
    }
  }

  // Realtime: auto-refresh when admin adds/edits schools
  useRealtime('schools', () => {
    fetchSchools()
  })

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    const results = schools.filter(
      (school) =>
        school.name.toLowerCase().includes(query.toLowerCase()) ||
        school.district.toLowerCase().includes(query.toLowerCase())
    )
    setFilteredSchools(results)
  }

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category)
    setIsDropdownOpen(false)
    const results = schools.filter(
      (school) => category === 'All Categories' || school.category === category
    )
    setFilteredSchools(results)
  }

  const toggleSchoolDetails = (school: School) => {
    setSelectedSchool(selectedSchool?.id === school.id ? null : school)
  }

  return (
    <main>
      <HeroSection
        title="Discover Schools in Uganda"
        subtitle="Find the right educational institution for your needs"
        ctaText="Start Searching"
        ctaLink="#search"
      />

      <Section title="Search Schools" subtitle="Find schools by name, location, or category">
        <div className="mb-8">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Search by school name or district..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-secondary focus:outline-none"
            />
          </div>
        </div>

        {/* Category Dropdown */}
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="min-w-[200px] px-4 py-3 bg-primary text-white rounded-lg flex items-center justify-between gap-2 shadow-md hover:bg-primary/90 transition-colors"
            >
              <span>{selectedCategory}</span>
              <svg
                className={`w-5 h-5 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            {isDropdownOpen && (
              <div className="absolute z-10 mt-2 w-full bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden">
                {SCHOOL_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    onClick={() => handleCategoryChange(category)}
                    className={`w-full px-4 py-3 text-left hover:bg-gray-100 transition-colors ${
                      selectedCategory === category ? 'bg-secondary/20 text-primary font-semibold' : 'text-gray-700'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {loading ? (
          <div className="text-center py-8">Loading schools...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSchools.map((school) => (
              <motion.div
                key={school.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer transition-all ${
                  selectedSchool?.id === school.id ? 'ring-4 ring-secondary' : 'hover:shadow-xl'
                }`}
                onClick={() => toggleSchoolDetails(school)}
              >
                {/* School Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={school.image}
                    alt={school.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute top-0 right-0 bg-secondary text-white px-3 py-1 m-2 rounded-full text-sm font-semibold">
                    ⭐ {school.rating}
                  </div>
                  <div className="absolute bottom-0 left-0 bg-primary/80 text-white px-3 py-1 rounded-tr-lg">
                    {school.category}
                  </div>
                </div>

                {/* School Basic Info */}
                <div className="p-4">
                  <h3 className="text-xl font-bold text-primary mb-1">{school.name}</h3>
                  <p className="text-gray-600 text-sm mb-2">📍 {school.district}</p>
                  <p className="text-gray-500 text-sm line-clamp-2">{school.description}</p>
                </div>

                {/* Expanded Details */}
                <AnimatePresence>
                  {selectedSchool?.id === school.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="border-t border-gray-200 bg-gray-50"
                    >
                      <div className="p-4 space-y-3">
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div>
                            <span className="text-gray-500">📅 Founded:</span>
                            <span className="ml-1 font-semibold">{school.founded}</span>
                          </div>
                          <div>
                            <span className="text-gray-500">👥 Students:</span>
                            <span className="ml-1 font-semibold">{school.students}</span>
                          </div>
                        </div>
                        
                        <div className="text-sm">
                          <span className="text-gray-500">📞 Phone:</span>
                          <span className="ml-1 font-semibold">{school.phone}</span>
                        </div>
                        
                        <div className="text-sm">
                          <span className="text-gray-500">✉️ Email:</span>
                          <span className="ml-1 font-semibold">{school.email}</span>
                        </div>
                        
                        <div className="text-sm">
                          <span className="text-gray-500">📍 Address:</span>
                          <span className="ml-1 font-semibold">{school.address}</span>
                        </div>

                        <div className="pt-2">
                          <span className="text-gray-500 text-sm">🏫 Facilities:</span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {school.facilities?.map((facility, idx) => (
                              <span key={idx} className="bg-primary/10 text-primary text-xs px-2 py-1 rounded">
                                {facility}
                              </span>
                            ))}
                          </div>
                        </div>

                        <a
                          href={`/schools/${school.id}`}
                          className="block text-center bg-secondary text-white py-2 rounded-lg mt-3 hover:bg-secondary/90 transition-colors"
                        >
                          View Full Profile
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Click to expand hint */}
                {selectedSchool?.id !== school.id && (
                  <div className="px-4 pb-4">
                    <p className="text-sm text-secondary font-medium">Click to see more details →</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}

        {!loading && filteredSchools.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No schools found matching your criteria.
          </div>
        )}
      </Section>
    </main>
  )
}

