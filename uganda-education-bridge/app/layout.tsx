import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import './globals.css'

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  title: 'Uganda Education Bridge | Your Gateway to Quality Education',
  description: 'Discover schools, find scholarships, access marketplace, explore job opportunities, and connect with education agents across Uganda.',
  keywords: 'Uganda education, schools, bursaries, scholarships, jobs, marketplace',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-white text-primary">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
