'use client'

import { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface SectionProps {
  title: string
  subtitle?: string
  children: ReactNode
  backgroundColor?: string
  padding?: string
}

const Section = ({
  title,
  subtitle,
  children,
  backgroundColor = 'bg-white',
  padding = 'py-16 md:py-24',
}: SectionProps) => {
  return (
    <section className={`${backgroundColor} ${padding} overflow-hidden`}>
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4 font-montserrat">
            {title}
          </h2>
          {subtitle && (
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-roboto">
              {subtitle}
            </p>
          )}
          {/* Decorative line */}
          <motion.div
            className="h-1 w-20 bg-gradient-to-r from-secondary to-accent mx-auto mt-4 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          />
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  )
}

export default Section
