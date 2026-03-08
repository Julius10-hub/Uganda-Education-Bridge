# Uganda Education Bridge - Frontend

A comprehensive web platform for education in Uganda built with Next.js, React, and TypeScript.

## Overview

Uganda Education Bridge is a centralized platform connecting:
- **Students** with schools, scholarships, and educational resources
- **Schools** with prospective students and educational opportunities
- **Educators** with job opportunities and professional resources
- **Consumers** with an education marketplace for books, materials, and services

## Features

✅ **School Directory** - Browse and search schools by category and location
✅ **Bursaries & Scholarships** - Find funding opportunities
✅ **Education Marketplace** - Buy and sell educational materials
✅ **Job Listings** - Employment opportunities in education sector
✅ **Events Calendar** - Discover educational events and activities
✅ **Past Papers Library** - Download exam preparation materials
✅ **Education Agents** - Connect with professional advisors
✅ **Feedback System** - Share suggestions and report issues

## Technology Stack

### Frontend
- **Framework**: Next.js 14 with React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3
- **Animations**: Framer Motion
- **HTTP Client**: Axios
- **Linting**: ESLint

### Design System
- **Primary Color**: #0A1F44 (Dark Blue)
- **Secondary Color**: #C9A227 (Gold)
- **Accent Color**: #0F7A4F (Green)
- **Typography**: Montserrat (headings), Roboto (body)

## Project Structure

```
uganda-education-bridge/
├── app/                          # Next.js 14 App Router
│   ├── page.tsx                   # Homepage
│   ├── layout.tsx                 # Root layout
│   ├── globals.css                # Global styles
│   ├── schools/page.tsx           # Schools directory
│   ├── bursaries/page.tsx         # Scholarships
│   ├── market/page.tsx            # Marketplace
│   ├── jobs/page.tsx              # Job listings
│   ├── activities/page.tsx        # Events
│   ├── pastpapers/page.tsx        # Study materials
│   ├── agents/page.tsx            # Education agents
│   ├── suggestion/page.tsx        # Feedback form
│   └── not-found.tsx              # 404 page
├── components/                    # Reusable React components
│   ├── Navbar.tsx                 # Navigation bar
│   ├── Footer.tsx                 # Footer
│   ├── HeroSection.tsx            # Hero banner
│   ├── Card.tsx                   # Card component
│   ├── Section.tsx                # Section wrapper
│   └── SearchBar.tsx              # Search input
├── services/                      # API services
│   ├── api.ts                     # Axios instance
│   ├── schoolService.ts           # Schools API
│   ├── bursaryService.ts          # Bursaries API
│   └── jobService.ts              # Jobs API
├── public/                        # Static assets
├── package.json                   # Dependencies
├── tsconfig.json                  # TypeScript config
├── tailwind.config.ts             # Tailwind config
├── postcss.config.js              # PostCSS config
├── next.config.js                 # Next.js config
└── README.md                      # This file
```

## Getting Started

### Prerequisites
- Node.js 18+ or higher
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   cd uganda-education-bridge
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Create environment file**
   ```bash
   cp .env.example .env.local
   ```

4. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open in browser**
   Visit [http://localhost:3000](http://localhost:3000)

## Available Commands

```bash
# Development
npm run dev              # Start dev server

# Production
npm run build           # Build for production
npm start              # Start production server

# Code Quality
npm run lint           # Run ESLint
npm run type-check     # Type checking
```

## Pages & Routes

| Page | Route | Description |
|------|-------|-------------|
| Homepage | `/` | Main landing page |
| Schools | `/schools` | School directory |
| Bursaries | `/bursaries` | Scholarships finder |
| Market | `/market` | Educational marketplace |
| Jobs | `/jobs` | Job listings |
| Activities | `/activities` | Events calendar |
| Past Papers | `/pastpapers` | Study materials library |
| Agents | `/agents` | Education professionals |
| Suggestion | `/suggestion` | Feedback form |

## Components

### Navbar
- Responsive navigation with mobile hamburger menu
- Quick links to all sections
- Sticky header

### Card
- Flexible product/service card component
- Support for images, badges, and action buttons
- Hover animations

### HeroSection
- Full-width banner with gradient background
- Customizable title and subtitle
- Call-to-action button support

### Section
- Page section wrapper with consistent styling
- Title and subtitle support
- Background color customization

### SearchBar
- Integrated search and filter
- Category support
- Form submission handling

## API Integration

All services use Axios with automatic token injection for authenticated requests.

### School Service
```typescript
await schoolService.getAll()
await schoolService.getById(id)
```

### Bursary Service
```typescript
await bursaryService.getAll()
await bursaryService.getById(id)
```

### Job Service
```typescript
await jobService.getAll()
await jobService.getById(id)
```

## Responsive Design

Mobile-first approach with Tailwind CSS breakpoints:
- **Mobile**: 1 column (< 768px)
- **Tablet**: 2 columns (768px - 1024px)
- **Laptop**: 3+ columns (> 1024px)

## Security Features

- JWT authentication support
- Protected routes ready
- CORS-ready API structure
- Input validation
- Error boundary implementation

## Future Enhancements

- Backend API (FastAPI/Flask)
- PostgreSQL database
- User authentication
- Admin dashboard
- Real-time notifications (WebSocket)
- Advanced search (Algolia)
- AI recommendations
- Payment integration
- School virtual tours (3D)

## Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Connect via Netlify UI
```

### Railway/Render
Push to Git repository and connect.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Next.js Image Optimization
- Automatic Code Splitting
- CSS Minification
- Fast Refresh for development
- Optimized for Core Web Vitals

## Environment Variables

Create `.env.local` with:
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## Error Handling

All API calls include try-catch with fallback mock data for demo purposes.

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit pull request

## License

MIT License - Open source for educational purposes

## Contact

- Email: info@ueb.ug
- Location: Kampal Uganda
- Website: www.ugandaeducationbridge.ug

---

**Built with ❤️ for Uganda's Education System**
