'use client'

import { useState, useEffect } from 'react'
import HeroSection from '@/components/HeroSection'
import Section from '@/components/Section'
import SearchBar from '@/components/SearchBar'

interface MarketItem {
  id: string
  title: string
  category: string
  price: string
  seller: string
  location: string
  phone?: string
  description?: string
  image?: string
  condition?: string
}

const defaultItems: MarketItem[] = [
  {
    id: '1', title: 'Physics Textbook S5/S6', category: 'textbooks', price: 'UGX 50,000',
    seller: 'John Doe', location: 'Kampala', phone: '+256700000001',
    description: 'Good condition A-Level Physics textbook. Slight highlights.',
    condition: 'Good',
  },
  {
    id: '2', title: 'School Uniform (Size M)', category: 'uniforms', price: 'UGX 100,000',
    seller: 'Elite Uniforms', location: 'Kampala', phone: '+256700000002',
    description: 'Brand new school uniforms for major Kampala schools.',
    condition: 'New',
  },
  {
    id: '3', title: 'Laptop - Lenovo ThinkPad', category: 'electronics', price: 'UGX 1,500,000',
    seller: 'Tech Store', location: 'Kampala', phone: '+256700000003',
    description: 'Used laptop in good condition. Core i5, 8GB RAM, 256GB SSD.',
    condition: 'Good',
  },
  {
    id: '4', title: 'Math Tuition (S4-S6)', category: 'tutoring', price: 'UGX 30,000/hr',
    seller: 'Prof. Muwanga', location: 'Wakiso', phone: '+256700000004',
    description: 'Mathematics tutoring for O/A-Level by experienced teacher with 15 years experience.',
    condition: 'Service',
  },
  {
    id: '5', title: 'Microscope Set', category: 'lab', price: 'UGX 300,000',
    seller: 'Science Lab Store', location: 'Jinja', phone: '+256700000005',
    description: 'Biology microscope for A-Level students. Fully functional.',
    condition: 'Good',
  },
  {
    id: '6', title: 'O-Level Practice Papers (2020-2024)', category: 'textbooks', price: 'UGX 40,000',
    seller: 'Study Hub', location: 'Entebbe', phone: '+256700000006',
    description: 'Complete set of recent UNEB past papers for all subjects.',
    condition: 'New',
  },
  {
    id: '7', title: 'English & Literature Tutoring', category: 'tutoring', price: 'UGX 25,000/hr',
    seller: 'Grace Namutebi', location: 'Kampala', phone: '+256700000007',
    description: 'English Language and Literature in English tutoring for S1-S6.',
    condition: 'Service',
  },
  {
    id: '8', title: 'Scientific Calculator (Casio)', category: 'electronics', price: 'UGX 80,000',
    seller: 'Albert Okot', location: 'Gulu', phone: '+256700000008',
    description: 'Casio FX-991ES scientific calculator. Brand new in box.',
    condition: 'New',
  },
]

const categories = [
  { id: 'all', name: 'All Items', icon: '🛒' },
  { id: 'textbooks', name: 'Textbooks', icon: '📚' },
  { id: 'uniforms', name: 'Uniforms', icon: '👕' },
  { id: 'electronics', name: 'Electronics', icon: '💻' },
  { id: 'tutoring', name: 'Tutoring', icon: '👨‍🏫' },
  { id: 'lab', name: 'Lab Equipment', icon: '🔬' },
]

const conditionColors: Record<string, string> = {
  New: 'bg-green-100 text-green-700',
  Good: 'bg-blue-100 text-blue-700',
  Service: 'bg-purple-100 text-purple-700',
}

export default function MarketPage() {
  const [items, setItems] = useState<MarketItem[]>(defaultItems)
  const [filteredItems, setFilteredItems] = useState<MarketItem[]>(defaultItems)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const filtered = items.filter((item) => {
      const matchSearch =
        !searchQuery ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.seller.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.location.toLowerCase().includes(searchQuery.toLowerCase())
      const matchCat = selectedCategory === 'all' || item.category === selectedCategory
      return matchSearch && matchCat
    })
    setFilteredItems(filtered)
  }, [searchQuery, selectedCategory, items])

  return (
    <main>
      <HeroSection
        title="Education Marketplace"
        subtitle="Buy and sell educational resources and services"
        backgroundImage="/images/gallery/lib.jpg"
      />

      <Section title="Browse Products & Services">
        <SearchBar
          placeholder="Search products, tutors, or location..."
          onSearch={setSearchQuery}
        />

        <div className="flex gap-2 flex-wrap justify-center my-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-1 ${
                selectedCategory === cat.id
                  ? 'bg-primary text-white'
                  : 'bg-gray-200 text-primary hover:bg-gray-300'
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {filteredItems.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p className="text-xl">No items found. Try different search terms.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="bg-gradient-to-br from-primary/10 to-secondary/10 h-40 flex items-center justify-center text-5xl">
                  {categories.find((c) => c.id === item.category)?.icon ?? '📦'}
                </div>
                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-gray-800 text-lg">{item.title}</h3>
                    {item.condition && (
                      <span className={`text-xs px-2 py-1 rounded-full font-semibold ${conditionColors[item.condition] ?? 'bg-gray-100 text-gray-700'}`}>
                        {item.condition}
                      </span>
                    )}
                  </div>
                  <p className="text-2xl font-bold text-secondary mb-2">{item.price}</p>
                  <p className="text-gray-500 text-sm mb-1">👤 {item.seller}</p>
                  <p className="text-gray-500 text-sm mb-3">📍 {item.location}</p>
                  {item.description && (
                    <p className="text-gray-600 text-sm mb-4">{item.description}</p>
                  )}
                  <div className="flex gap-2">
                    <a
                      href={item.phone ? `tel:${item.phone.replace(/\s/g, '')}` : `mailto:market@ugandaeducationbridge.ug?subject=Inquiry about ${encodeURIComponent(item.title)}`}
                      className="flex-1 text-center bg-primary text-white py-2 rounded-lg font-semibold hover:bg-opacity-90 transition-colors text-sm"
                    >
                      📞 Contact Seller
                    </a>
                    <a
                      href={`mailto:market@ugandaeducationbridge.ug?subject=Inquiry about ${encodeURIComponent(item.title)}`}
                      className="flex-1 text-center border-2 border-primary text-primary py-2 rounded-lg font-semibold hover:bg-primary hover:text-white transition-colors text-sm"
                    >
                      ✉️ Email
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Section>

      <Section title="Sell on the Marketplace" backgroundColor="bg-light">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-gray-700 text-lg mb-4">
            Have educational items to sell or tutoring services to offer? List them on Uganda Education Bridge and reach thousands of students.
          </p>
          <a
            href="mailto:market@ugandaeducationbridge.ug?subject=List an Item on the Marketplace"
            className="btn-primary inline-block"
          >
            List Your Item
          </a>
        </div>
      </Section>
    </main>
  )
}
