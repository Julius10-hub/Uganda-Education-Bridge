'use client'

import { motion } from 'framer-motion'
import { BiBook, BiGift, BiUser, BiNews } from 'react-icons/bi'

interface CardData {
  label: string
  value: number
  icon: any
  color: string
  bgColor: string
}

interface DashboardCardsProps {
  data?: CardData[]
}

export default function DashboardCards({ data }: DashboardCardsProps) {
  const defaultData: CardData[] = [
    {
      label: 'Total Schools',
      value: 0,
      icon: BiBook,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      label: 'Total Bursaries',
      value: 0,
      icon: BiGift,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      label: 'Total Users',
      value: 0,
      icon: BiUser,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      label: 'Total Posts',
      value: 0,
      icon: BiNews,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
  ]

  const displayData = data || defaultData

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {displayData.map((card, index) => {
        const Icon = card.icon
        return (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
            className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-secondary"
          >
            {/* Icon */}
            <motion.div
              whileHover={{ scale: 1.1, rotate: 10 }}
              className={`${card.bgColor} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}
            >
              <Icon className={`text-2xl ${card.color}`} />
            </motion.div>

            {/* Label */}
            <p className="text-sm text-gray-600 font-roboto mb-2">
              {card.label}
            </p>

            {/* Value */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-3xl font-bold text-primary font-montserrat"
            >
              {card.value}
            </motion.p>
          </motion.div>
        )
      })}
    </motion.div>
  )
}
