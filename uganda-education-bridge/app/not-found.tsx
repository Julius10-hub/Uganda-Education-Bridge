import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'

export default function NotFound() {
  return (
    <main>
      <Navbar />
      <section className="min-h-screen flex items-center justify-center bg-light">
        <div className="text-center px-4">
          <div className="text-8xl font-bold text-secondary mb-4">404</div>
          <h1 className="text-4xl font-bold text-primary mb-2">Page Not Found</h1>
          <p className="text-xl text-gray-600 mb-8">
            Sorry, the page you're looking for doesn't exist.
          </p>
          <Link href="/" className="btn-primary">
            Return to Home
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  )
}
