'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

interface SearchBarProps {
  placeholder?: string
  onSearch?: (query: string) => void
  categories?: string[]
}

const SearchBar = ({
  placeholder = 'Search schools, jobs, resources...',
  onSearch,
  categories,
}: SearchBarProps) => {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [isFocused, setIsFocused] = useState(false)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (onSearch) {
      onSearch(query)
    }
  }

  return (
    <motion.form 
      onSubmit={handleSearch} 
      className="flex gap-3 flex-col md:flex-row w-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="flex-1 relative"
        animate={isFocused ? { scale: 1.02 } : { scale: 1 }}
      >
        <input
          type="text"
          placeholder={placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-secondary focus:outline-none transition-all shadow-sm hover:shadow-md"
        />
        <motion.div
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
          animate={isFocused ? { opacity: 0 } : { opacity: 1 }}
        >
          🔍
        </motion.div>
      </motion.div>

      {categories && (
        <motion.select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-secondary focus:outline-none transition-all shadow-sm min-w-fit"
          whileHover={{ borderColor: '#C9A227' }}
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </motion.select>
      )}

      <motion.button
        type="submit"
        className="btn-primary whitespace-nowrap"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Search
      </motion.button>
    </motion.form>
  )
}

export default SearchBar
