'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

const Footer = () => {
  const currentYear = new Date().getFullYear()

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
    <footer className="bg-gradient-to-b from-primary to-blue-900 text-white py-12 border-t-4 border-secondary">
      <div className="container-custom">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* About */}
          <motion.div variants={itemVariants}>
            <h3 className="text-3xl font-bold mb-4 text-secondary">🎓</h3>
            <h3 className="text-lg font-bold mb-4 font-montserrat">Uganda Education Bridge</h3>
            <p className="text-gray-300 text-sm leading-relaxed font-roboto">
              Connecting students and educators across Uganda with quality education resources and opportunities.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h4 className="font-bold mb-4 text-secondary font-montserrat">Quick Links</h4>
            <ul className="space-y-2 text-sm font-roboto">
              <li>
                <Link href="/schools" className="hover:text-secondary transition-colors duration-200 relative group">
                  Schools
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-secondary group-hover:w-full transition-all duration-300" />
                </Link>
              </li>
              <li>
                <Link href="/bursaries" className="hover:text-secondary transition-colors duration-200 relative group">
                  Bursaries
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-secondary group-hover:w-full transition-all duration-300" />
                </Link>
              </li>
              <li>
                <Link href="/market" className="hover:text-secondary transition-colors duration-200 relative group">
                  Market
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-secondary group-hover:w-full transition-all duration-300" />
                </Link>
              </li>
              <li>
                <Link href="/jobs" className="hover:text-secondary transition-colors duration-200 relative group">
                  Jobs
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-secondary group-hover:w-full transition-all duration-300" />
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div variants={itemVariants}>
            <h4 className="font-bold mb-4 text-secondary font-montserrat">Resources</h4>
            <ul className="space-y-2 text-sm font-roboto">
              <li>
                <Link href="/activities" className="hover:text-secondary transition-colors duration-200 relative group">
                  Activities
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-secondary group-hover:w-full transition-all duration-300" />
                </Link>
              </li>
              <li>
                <Link href="/pastpapers" className="hover:text-secondary transition-colors duration-200 relative group">
                  Past Papers
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-secondary group-hover:w-full transition-all duration-300" />
                </Link>
              </li>
              <li>
                <Link href="/agents" className="hover:text-secondary transition-colors duration-200 relative group">
                  Agents
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-secondary group-hover:w-full transition-all duration-300" />
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-secondary transition-colors duration-200 relative group">
                  About Us
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-secondary group-hover:w-full transition-all duration-300" />
                </Link>
              </li>
              <li>
                <Link href="/suggestion" className="hover:text-secondary transition-colors duration-200 relative group">
                  Feedback
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-secondary group-hover:w-full transition-all duration-300" />
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={itemVariants}>
            <h4 className="font-bold mb-4 text-secondary font-montserrat">Contact</h4>
            <div className="text-sm text-gray-300 space-y-2 font-roboto">
              <p>📧 Email: info@ueb.ug</p>
              <p>📞 Phone: +256 XXX XXX XXX</p>
              <p>📍 Location: Kampala, Uganda</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <motion.div
          className="border-t border-gray-600 my-8"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        />

        {/* Bottom Section */}
        <motion.div
          className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 font-roboto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p>&copy; {currentYear} Uganda Education Bridge. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="#" className="hover:text-secondary transition-colors duration-200">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="#" className="hover:text-secondary transition-colors duration-200">
              Terms of Service
            </Link>
            <span>•</span>
            <Link href="#" className="hover:text-secondary transition-colors duration-200">
              Sitemap
            </Link>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
