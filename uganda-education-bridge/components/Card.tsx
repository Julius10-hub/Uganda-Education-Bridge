'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface CardProps {
  image?: string
  title: string
  subtitle?: string
  description?: string
  price?: string
  location?: string
  badge?: string
  badgeColor?: string
  rating?: number
  actions?: Array<{
    text: string
    href: string
    style?: 'primary' | 'secondary'
  }>
  children?: ReactNode
}

const Card = ({
  image,
  title,
  subtitle,
  description,
  price,
  location,
  badge,
  badgeColor = 'bg-secondary',
  rating,
  actions,
  children,
}: CardProps) => {
  return (
    <motion.div 
      className="card overflow-hidden h-full flex flex-col hover:shadow-2xl transition-shadow duration-300 group cursor-default"
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
    >
      {/* Image Section */}
      {image && (
        <div className="relative h-48 bg-gray-200 overflow-hidden">
          <motion.div
            className="w-full h-full"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.4 }}
          >
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
          {badge && (
            <motion.div 
              className={`absolute top-4 right-4 ${badgeColor} text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg`}
              initial={{ opacity: 0, x: 10 }}
              whileHover={{ opacity: 1 }}
            >
              {badge}
            </motion.div>
          )}
        </div>
      )}

      {/* Content Section */}
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="text-lg font-bold text-primary mb-2 line-clamp-2 font-montserrat">
          {title}
        </h3>

        {subtitle && (
          <p className="text-sm text-secondary font-semibold mb-2 font-roboto">
            {subtitle}
          </p>
        )}

        {description && (
          <p className="text-gray-600 text-sm mb-3 line-clamp-3 font-roboto">
            {description}
          </p>
        )}

        {price && (
          <p className="text-2xl font-bold text-accent mb-2 font-montserrat">
            {price}
          </p>
        )}

        {rating && (
          <div className="flex items-center gap-1 mb-2">
            <span className="text-yellow-400">★★★★☆</span>
            <span className="text-sm text-gray-500">({rating})</span>
          </div>
        )}

        {location && (
          <p className="text-sm text-gray-500 mb-4 flex items-center gap-1 font-roboto">
            📍 {location}
          </p>
        )}

        {children}

        {/* Actions */}
        {actions && (
          <div className="flex gap-2 mt-auto pt-4">
            {actions.map((action, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1"
              >
                <Link
                  href={action.href}
                  className={`block py-2 rounded text-center font-semibold transition-all duration-300 ${
                    action.style === 'primary'
                      ? 'bg-secondary text-white hover:bg-opacity-90'
                      : 'bg-gray-200 text-primary hover:bg-gray-300'
                  }`}
                >
                  {action.text}
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default Card
