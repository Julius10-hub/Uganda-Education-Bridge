'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import HeroSection from '@/components/HeroSection'
import Section from '@/components/Section'
import Card from '@/components/Card'
import { schoolService, School } from '@/services/schoolService'

export default function SchoolProfilePage() {
  const params = useParams()
  const [school, setSchool] = useState<School | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('about')

  useEffect(() => {
    const fetchSchool = async () => {
      setLoading(true)
      try {
        const id = params.id as string
        const data = await schoolService.getById(id)
        setSchool(data)
      } catch (error) {
        console.error('Error loading school:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchSchool()
  }, [params.id])

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-secondary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading school details...</p>
        </div>
      </main>
    )
  }

  if (!school) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-primary mb-4">School Not Found</h2>
          <Link href="/schools" className="btn-primary">
            Back to Schools
          </Link>
        </div>
      </main>
    )
  }

  // Mock gallery images
  const galleryImages = [
    school.image || 'https://via.placeholder.com/800x400?text=School',
    'https://via.placeholder.com/800x400?text=Campus',
    'https://via.placeholder.com/800x400?text=Classroom',
    'https://via.placeholder.com/800x400?text=Library',
    'https://via.placeholder.com/800x400?text=Lab',
    'https://via.placeholder.com/800x400?text=Sports',
  ]

  // Mock facilities
  const facilities = [
    { name: 'Computer Lab', icon: '💻', available: true },
    { name: 'Science Lab', icon: '🔬', available: true },
    { name: 'Library', icon: '📚', available: true },
    { name: 'Sports Field', icon: '⚽', available: true },
    { name: 'Swimming Pool', icon: '🏊', available: false },
    { name: 'Hostel', icon: '🛏️', available: true },
    { name: 'Cafeteria', icon: '🍽️', available: true },
    { name: 'Transport', icon: '🚌', available: true },
  ]

  // Mock reviews
  const reviews = [
    { name: 'John Doe', rating: 5, date: '2024-01-15', comment: 'Excellent school with great teachers!' },
    { name: 'Jane Smith', rating: 4, date: '2024-01-10', comment: 'Good academic performance and environment.' },
    { name: 'Robert Brown', rating: 5, date: '2024-01-05', comment: 'My daughter loves this school!' },
  ]

  return (
    <main>
      {/* School Header Banner */}
      <div className="relative h-80 bg-gradient-to-r from-primary to-accent">
        <img
          src={school.image || 'https://via.placeholder.com/1200x400?text=School'}
          alt={school.name}
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute bottom-0 left-0 right-0 p-8 container-custom">
          <div className="text-white">
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-secondary px-3 py-1 rounded-full text-sm font-semibold">
                {school.category}
              </span>
              <span className="flex items-center gap-1">
                ⭐ {school.rating}/5
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-2">{school.name}</h1>
            <p className="text-xl flex items-center gap-2">
              📍 {school.district}, Uganda
            </p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white shadow-md py-4">
        <div className="container-custom">
          <div className="flex flex-wrap gap-4 justify-between items-center">
            <div className="flex gap-4">
              <button className="btn-primary">Apply Now</button>
              <button className="btn-outline">Schedule Visit</button>
            </div>
            <div className="flex gap-4">
              <span className="flex items-center gap-2">
                📞 +256 700 000 000
              </span>
              <span className="flex items-center gap-2">
                ✉️ info@{school.name.toLowerCase().replace(/\s/g, '')}.ug
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-gray-100 sticky top-16 z-40">
        <div className="container-custom">
          <div className="flex gap-8 overflow-x-auto">
            {['About', 'Gallery', 'Facilities', 'Location', 'Reviews'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab.toLowerCase())}
                className={`py-4 px-2 font-semibold border-b-4 transition-colors ${
                  activeTab === tab.toLowerCase()
                    ? 'border-secondary text-primary'
                    : 'border-transparent text-gray-500 hover:text-primary'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="container-custom py-8">
        {activeTab === 'about' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Section title="About Us" padding="py-0">
                <p className="text-gray-700 text-lg leading-relaxed">
                  {school.description || `${school.name} is a prestigious educational institution located in ${school.district}, Uganda. 
                  We are committed to providing quality education that nurtures young minds and prepares students for the challenges 
                  of the modern world. Our dedicated teachers and modern facilities create an optimal learning environment.`}
                </p>
                <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-gray-100 p-4 rounded-lg text-center">
                    <div className="text-3xl font-bold text-secondary">500+</div>
                    <div className="text-gray-600">Students</div>
                  </div>
                  <div className="bg-gray-100 p-4 rounded-lg text-center">
                    <div className="text-3xl font-bold text-secondary">50+</div>
                    <div className="text-gray-600">Teachers</div>
                  </div>
                  <div className="bg-gray-100 p-4 rounded-lg text-center">
                    <div className="text-3xl font-bold text-secondary">30+</div>
                    <div className="text-gray-600">Clubs</div>
                  </div>
                  <div className="bg-gray-100 p-4 rounded-lg text-center">
                    <div className="text-3xl font-bold text-secondary">95%</div>
                    <div className="text-gray-600">Pass Rate</div>
                  </div>
                </div>
              </Section>
            </div>
            <div>
              <Section title="Quick Facts" padding="py-0">
                <div className="bg-gray-100 p-6 rounded-lg space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-500 text-sm">Category</h4>
                    <p className="font-semibold">{school.category}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-500 text-sm">District</h4>
                    <p className="font-semibold">{school.district}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-500 text-sm">School Type</h4>
                    <p className="font-semibold">Day & Boarding</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-500 text-sm">Curriculum</h4>
                    <p className="font-semibold">UGANDA National Curriculum</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-500 text-sm">Year Established</h4>
                    <p className="font-semibold">1985</p>
                  </div>
                </div>
              </Section>
            </div>
          </div>
        )}

        {activeTab === 'gallery' && (
          <Section title="Photo Gallery" padding="py-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {galleryImages.map((img, idx) => (
                <div key={idx} className="relative h-64 rounded-lg overflow-hidden group">
                  <img
                    src={img}
                    alt={`Gallery ${idx + 1}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          </Section>
        )}

        {activeTab === 'facilities' && (
          <Section title="School Facilities" padding="py-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {facilities.map((facility, idx) => (
                <div
                  key={idx}
                  className={`p-6 rounded-lg text-center ${
                    facility.available ? 'bg-white shadow-md' : 'bg-gray-100 opacity-60'
                  }`}
                >
                  <div className="text-4xl mb-3">{facility.icon}</div>
                  <h4 className="font-semibold">{facility.name}</h4>
                  <p className={`text-sm ${facility.available ? 'text-green-600' : 'text-red-500'}`}>
                    {facility.available ? '✓ Available' : 'Not Available'}
                  </p>
                </div>
              ))}
            </div>
          </Section>
        )}

        {activeTab === 'location' && (
          <Section title="Location" padding="py-0">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4">🗺️</div>
                    <p className="text-gray-600">Map View</p>
                    <p className="text-sm text-gray-500">{school.district}, Uganda</p>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold mb-4">Contact Information</h3>
                  <div className="space-y-3">
                    <p className="flex items-center gap-2">
                      <span className="text-xl">📍</span>
                      <span>{school.district}, Uganda</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="text-xl">📞</span>
                      <span>+256 700 000 000</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="text-xl">✉️</span>
                      <span>info@{school.name.toLowerCase().replace(/\s/g, '')}.ug</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="text-xl">🌐</span>
                      <span>www.{school.name.toLowerCase().replace(/\s/g, '')}.ug</span>
                    </p>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-4">Office Hours</h3>
                  <p>Monday - Friday: 8:00 AM - 5:00 PM</p>
                  <p>Saturday: 9:00 AM - 1:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </div>
          </Section>
        )}

        {activeTab === 'reviews' && (
          <Section title="Reviews & Ratings" padding="py-0">
            <div className="flex items-center gap-8 mb-8">
              <div className="text-center">
                <div className="text-5xl font-bold text-secondary">{school.rating}</div>
                <div className="flex gap-1 justify-center my-2">{'⭐'.repeat(Math.floor(school.rating))}</div>
                <p className="text-gray-600">{reviews.length} Reviews</p>
              </div>
              <div className="flex-1">
                {[5, 4, 3, 2, 1].map((star) => (
                  <div key={star} className="flex items-center gap-2 mb-1">
                    <span className="w-8">{star} ⭐</span>
                    <div className="flex-1 h-2 bg-gray-200 rounded-full">
                      <div
                        className="h-2 bg-secondary rounded-full"
                        style={{ width: star === 5 ? '70%' : star === 4 ? '20%' : '10%' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              {reviews.map((review, idx) => (
                <div key={idx} className="bg-gray-100 p-6 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-semibold">{review.name}</h4>
                      <p className="text-sm text-gray-500">{review.date}</p>
                    </div>
                    <div className="flex gap-1">{'⭐'.repeat(review.rating)}</div>
                  </div>
                  <p className="text-gray-700">{review.comment}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <button className="btn-outline">Write a Review</button>
            </div>
          </Section>
        )}
      </div>

      {/* Related Schools */}
      <Section
        title="Other Schools"
        subtitle="You might also be interested in these schools"
        backgroundColor="bg-light"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: 'St. Mary\'s College', district: 'Namagunga', category: 'Secondary' },
            { name: 'Namilyango College', district: 'Kampala', category: 'Secondary' },
            { name: 'King\'s College Budo', district: 'Wakiso', category: 'Secondary' },
          ].map((s, idx) => (
            <Card
              key={idx}
              title={s.name}
              subtitle={s.category}
              location={s.district}
              image="https://via.placeholder.com/400x300?text=School"
              badge="⭐ 4.5"
              actions={[
                { text: 'View Profile', href: '/schools/2', style: 'primary' },
              ]}
            />
          ))}
        </div>
      </Section>
    </main>
  )
}

