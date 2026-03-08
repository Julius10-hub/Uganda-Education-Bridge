'use client'

import HeroSection from '@/components/HeroSection'
import Section from '@/components/Section'
import Card from '@/components/Card'

export default function AboutPage() {
  const teamMembers = [
    {
      name: 'Dr. Sarah Nakato',
      title: 'Founder & CEO',
      bio: 'Education specialist with 15+ years experience in educational leadership.',
      image: 'https://via.placeholder.com/300x300?text=Sarah',
    },
    {
      name: 'James Okello',
      title: 'Chief Technology Officer',
      bio: 'Software engineer passionate about using technology to improve education.',
      image: 'https://via.placeholder.com/300x300?text=James',
    },
    {
      name: 'Mary Amooti',
      title: 'Head of Operations',
      bio: 'Operations expert ensuring smooth platform functionality.',
      image: 'https://via.placeholder.com/300x300?text=Mary',
    },
    {
      name: 'David Muwonge',
      title: 'Head of Partnerships',
      bio: 'Building relationships with schools and education stakeholders.',
      image: 'https://via.placeholder.com/300x300?text=David',
    },
  ]

  const values = [
    {
      title: 'Accessibility',
      description: 'Making quality education information available to all Ugandans.',
      icon: '🌍',
    },
    {
      title: 'Transparency',
      description: 'Providing honest and accurate information about educational institutions.',
      icon: '✅',
    },
    {
      title: 'Innovation',
      description: 'Using modern technology to solve education challenges.',
      icon: '💡',
    },
    {
      title: 'Community',
      description: 'Building a connected education ecosystem in Uganda.',
      icon: '🤝',
    },
  ]

  const milestones = [
    { year: '2020', title: 'Platform Launched', description: 'Uganda Education Bridge goes live.' },
    { year: '2021', title: '100+ Schools', description: 'Partnered with over 100 schools across Uganda.' },
    { year: '2022', title: '10,000+ Users', description: 'Reached milestone of 10,000 active users.' },
    { year: '2023', title: 'Scholarship Portal', description: 'Launched comprehensive scholarship tracking system.' },
    { year: '2024', title: 'Marketplace', description: 'Added education marketplace for resources.' },
  ]

  const partners = [
    { name: 'Ministry of Education', logo: '🏛️' },
    { name: 'UNEB', logo: '📋' },
    { name: 'Makerere University', logo: '🎓' },
    { name: 'Uganda Teachers Union', logo: '👨‍🏫' },
  ]

  return (
    <main>
      <HeroSection
        title="About Uganda Education Bridge"
        subtitle="Connecting Students, Parents, and Educators Across Uganda"
        ctaText="Get Started"
        ctaLink="/schools"
      />

      {/* Mission & Vision */}
      <Section
        title="Our Mission & Vision"
        subtitle="Empowering Ugandans through accessible education"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-primary to-accent p-8 rounded-xl text-white">
            <div className="text-5xl mb-4">🎯</div>
            <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
            <p className="text-lg">
              To bridge the gap between students and quality education opportunities in Uganda 
              by providing a comprehensive, transparent, and accessible platform that connects 
              learners with schools, scholarships, and educational resources.
            </p>
          </div>
          <div className="bg-gradient-to-br from-secondary to-accent p-8 rounded-xl text-white">
            <div className="text-5xl mb-4">🔭</div>
            <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
            <p className="text-lg">
              To become the leading digital education platform in East Africa, 
              transforming how Ugandans access and engage with educational opportunities 
              for a brighter future.
            </p>
          </div>
        </div>
      </Section>

      {/* Our Values */}
      <Section
        title="Our Core Values"
        subtitle="What drives us every day"
        backgroundColor="bg-light"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, idx) => (
            <Card
              key={idx}
              title={value.title}
              description={value.description}
              children={
                <div className="text-5xl text-center mt-4">{value.icon}</div>
              }
            />
          ))}
        </div>
      </Section>

      {/* Our Story */}
      <Section title="Our Story">
        <div className="max-w-4xl mx-auto">
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            Uganda Education Bridge was founded in 2020 with a simple yet powerful idea: 
            every student in Uganda deserves access to quality education information. 
            We recognized that many students and parents struggled to find reliable information 
            about schools, scholarships, and educational opportunities.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            What started as a directory of schools has grown into a comprehensive platform 
            offering bursary information, job opportunities, a marketplace for educational 
            resources, past papers, and connections with education professionals.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed">
            Today, we serve thousands of users across Uganda, helping them make informed 
            decisions about their education and careers. We continue to innovate and expand 
            our services to meet the evolving needs of the education sector.
          </p>
        </div>
      </Section>

      {/* Timeline */}
      <Section
        title="Our Journey"
        subtitle="Key milestones in our growth"
        backgroundColor="bg-light"
      >
        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-secondary hidden md:block" />
          <div className="space-y-12">
            {milestones.map((milestone, idx) => (
              <div
                key={idx}
                className={`flex items-center ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                <div className="flex-1 md:text-right hidden md:block">
                  <div className="bg-white p-4 rounded-lg shadow-md inline-block">
                    <h4 className="font-bold text-lg text-primary">{milestone.title}</h4>
                    <p className="text-gray-600 text-sm">{milestone.description}</p>
                  </div>
                </div>
                <div className="mx-4 hidden md:block">
                  <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center text-white font-bold">
                    {idx + 1}
                  </div>
                </div>
                <div className="flex-1 md:hidden">
                  <div className="bg-white p-4 rounded-lg shadow-md">
                    <span className="text-secondary font-bold">{milestone.year}</span>
                    <h4 className="font-bold text-lg text-primary">{milestone.title}</h4>
                    <p className="text-gray-600 text-sm">{milestone.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Our Team */}
      <Section title="Meet Our Team">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, idx) => (
            <div key={idx} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-64 object-cover"
              />
              <div className="p-4">
                <h4 className="text-xl font-bold text-primary">{member.name}</h4>
                <p className="text-secondary font-semibold mb-2">{member.title}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Partners */}
      <Section
        title="Our Partners"
        subtitle="Working together for education"
        backgroundColor="bg-light"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {partners.map((partner, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center hover:shadow-lg transition-shadow"
            >
              <div className="text-5xl mb-3">{partner.logo}</div>
              <h4 className="font-semibold text-center">{partner.name}</h4>
            </div>
          ))}
        </div>
      </Section>

      {/* Stats */}
      <Section
        title="Platform Statistics"
        subtitle="Our impact in numbers"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { number: '500+', label: 'Schools Listed' },
            { number: '1,000+', label: 'Scholarships' },
            { number: '10,000+', label: 'Active Users' },
            { number: '50+', label: 'Partners' },
          ].map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-5xl font-bold text-secondary mb-2">{stat.number}</div>
              <p className="text-xl text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section title="Join Our Community" padding="py-16">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xl text-gray-700 mb-8">
            Be part of the Uganda Education Bridge community and access endless 
            educational opportunities.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="/schools" className="btn-primary">
              Explore Schools
            </a>
            <a href="/bursaries" className="btn-outline">
              Find Scholarships
            </a>
            <a href="/suggestion" className="btn-secondary">
              Contact Us
            </a>
          </div>
        </div>
      </Section>
    </main>
  )
}

