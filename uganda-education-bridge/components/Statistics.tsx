'use client'

import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

interface StatItem {
  label: string
  value: number
  suffix?: string
}

interface StatisticsProps {
  stats: StatItem[]
}

const AnimatedCounter = ({ value, suffix = '' }: { value: number; suffix?: string }) => {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true)
      }
    })

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [])

  useEffect(() => {
    if (!isInView) return

    let start = 0
    const increment = value / 50
    const timer = setInterval(() => {
      start += increment
      if (start >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 30)

    return () => clearInterval(timer)
  }, [isInView, value])

  return (
    <div ref={ref} className="text-4xl md:text-5xl font-bold text-secondary font-montserrat">
      {count.toLocaleString()}
      {suffix}
    </div>
  )
}

const Statistics = ({ stats }: StatisticsProps) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <motion.div
      className="grid grid-cols-2 md:grid-cols-4 gap-8"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          className="text-center p-6 rounded-lg bg-white shadow-lg hover:shadow-xl transition-shadow"
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
        >
          <AnimatedCounter value={stat.value} suffix={stat.suffix} />
          <p className="text-gray-600 mt-4 font-roboto font-medium">{stat.label}</p>
        </motion.div>
      ))}
    </motion.div>
  )
}

export default Statistics
