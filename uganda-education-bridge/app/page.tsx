import HeroSection from '@/components/HeroSection'
import Section from '@/components/Section'
import Card from '@/components/Card'
import SearchBar from '@/components/SearchBar'
import Statistics from '@/components/Statistics'
import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <HeroSection
        title="Connecting Uganda's Education"
        subtitle="Schools • Opportunities • Innovation"
        backgroundImage="/images/gallery/school.jpg"
        height="h-screen"
        ctaText="Explore Schools"
        ctaLink="/schools"
      />

      {/* Search Section */}
      <Section
        backgroundColor="bg-gradient-to-b from-primary to-blue-900 text-white"
        title=""
        padding="py-12"
      >
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-6 text-center font-montserrat">
            Find What You're Looking For
          </h2>
          <SearchBar
            placeholder="Search schools, jobs, bursaries, resources..."
            categories={['Schools', 'Jobs', 'Bursaries', 'Market', 'Activities']}
          />
        </div>
      </Section>

      {/* Featured Schools */}
      <Section
        title="Featured Schools"
        subtitle="Discover top-rated educational institutions across Uganda"
        backgroundColor="bg-light"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: 'Kampala High School',
              subtitle: 'Secondary Education',
              location: 'Kampala',
              image: '/images/gallery/pri 1.jpg',
              rating: 4.5,
            },
            {
              title: "St. Henry's College",
              subtitle: 'Secondary Education',
              location: 'Masaka',
              image: '/images/gallery/sec 2.jpg',
              rating: 4.8,
            },
            {
              title: 'Nairobi School Uganda',
              subtitle: 'Primary & Secondary',
              location: 'Entebbe',
              image: '/images/gallery/tec 1.jpg',
              rating: 4.6,
            },
          ].map((school, idx) => (
            <Card
              key={idx}
              title={school.title}
              subtitle={school.subtitle}
              location={school.location}
              image={school.image}
              rating={school.rating}
              badge="Featured"
              actions={[
                { text: 'View Profile', href: '/schools', style: 'primary' },
              ]}
            />
          ))}
        </div>
        <div className="text-center mt-8">
          <Link href="/schools" className="btn-primary">
            View All Schools
          </Link>
        </div>
      </Section>

      {/* Bursaries Section */}
      <Section
        title="Available Bursaries & Scholarships"
        subtitle="Find funding opportunities for your education"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: 'Presidential Scholarship',
              subtitle: 'Government of Uganda',
              price: 'UGX 5M+',
              badge: 'New',
              badgeColor: 'bg-accent',
            },
            {
              title: 'Makerere University Grant',
              subtitle: 'Makerere University',
              price: 'UGX 3M+',
              badge: 'Open',
              badgeColor: 'bg-secondary',
            },
            {
              title: 'NGO Education Fund',
              subtitle: 'International Partners',
              price: 'UGX 2M+',
              badge: 'Limited',
              badgeColor: 'bg-orange-500',
            },
          ].map((bursary, idx) => (
            <Card
              key={idx}
              title={bursary.title}
              subtitle={bursary.subtitle}
              price={bursary.price}
              badge={bursary.badge}
              badgeColor={bursary.badgeColor}
              actions={[
                { text: 'Apply', href: '/bursaries', style: 'primary' },
              ]}
            />
          ))}
        </div>
        <div className="text-center mt-8">
          <Link href="/bursaries" className="btn-primary">
            Browse All Opportunities
          </Link>
        </div>
      </Section>

      {/* Education Market */}
      <Section
        title="Education Marketplace"
        subtitle="Buy and sell educational resources and services"
        backgroundColor="bg-light"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: 'Textbooks', icon: '📚', description: 'Study materials' },
            { title: 'Uniforms', icon: '👕', description: 'School uniforms' },
            { title: 'Electronics', icon: '💻', description: 'Tech devices' },
            { title: 'Tutoring', icon: '👨‍🏫', description: 'Expert tutors' },
          ].map((item, idx) => (
            <Card
              key={idx}
              title={item.title}
              description={item.description}
              children={<div className="text-5xl mb-3">{item.icon}</div>}
              actions={[
                { text: 'Browse', href: '/market', style: 'primary' },
              ]}
            />
          ))}
        </div>
      </Section>

      {/* Job Opportunities */}
      <Section
        title="Job Opportunities"
        subtitle="Find employment in the education sector"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              title: 'Mathematics Teacher',
              organization: 'Kampala High School',
              location: 'Kampala',
              badge: 'Urgent',
            },
            {
              title: 'School Administrator',
              organization: "St. Henry's College",
              location: 'Masaka',
              badge: 'Open',
            },
            {
              title: 'IT Coordinator',
              organization: 'Nairobi School Uganda',
              location: 'Entebbe',
              badge: 'Open',
            },
            {
              title: 'Guidance Counselor',
              organization: 'Elite Academy',
              location: 'Jinja',
              badge: 'Open',
            },
          ].map((job, idx) => (
            <Card
              key={idx}
              title={job.title}
              subtitle={job.organization}
              location={job.location}
              badge={job.badge}
              badgeColor={job.badge === 'Urgent' ? 'bg-red-500' : 'bg-accent'}
              actions={[
                { text: 'Apply Now', href: '/jobs', style: 'primary' },
              ]}
            />
          ))}
        </div>
        <div className="text-center mt-8">
          <Link href="/jobs" className="btn-primary">
            View All Jobs
          </Link>
        </div>
      </Section>

      {/* Statistics Section */}
      <Section
        title="Platform Statistics"
        subtitle="Connecting Education Stakeholders in Uganda"
        backgroundColor="bg-gradient-to-r from-primary to-blue-900 text-white py-20"
        padding="py-20"
      >
        <Statistics
          stats={[
            { label: 'Schools', value: 500, suffix: '+' },
            { label: 'Scholarships', value: 1000, suffix: '+' },
            { label: 'Resources', value: 5000, suffix: '+' },
            { label: 'Students', value: 10000, suffix: '+' },
          ]}
        />
      </Section>

      {/* Call to Action */}
      <Section
        title="Explore More Features"
        subtitle="Access all the tools you need for your education journey"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Activities & Events',
              description: 'Discover educational events happening near you',
              link: '/activities',
              icon: '📅',
            },
            {
              title: 'Past Papers',
              description: 'Access exam papers and study materials',
              link: '/pastpapers',
              icon: '📖',
            },
            {
              title: 'Education Agents',
              description: 'Connect with education professionals',
              link: '/agents',
              icon: '🤝',
            },
          ].map((feature, idx) => (
            <Card
              key={idx}
              title={feature.title}
              description={feature.description}
              children={<div className="text-5xl mb-3">{feature.icon}</div>}
              actions={[
                { text: 'Explore', href: feature.link, style: 'primary' },
              ]}
            />
          ))}
        </div>
      </Section>
    </main>
  )
}
