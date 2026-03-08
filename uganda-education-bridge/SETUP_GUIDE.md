# Uganda Education Bridge - Setup Guide

Complete step-by-step installation and setup instructions.

## System Requirements

- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **OS**: Windows, macOS, or Linux
- **RAM**: Minimum 2GB
- **Disk Space**: 500MB

## Installation Steps

### Step 1: Install Node.js

**Windows:**
1. Download from [nodejs.org](https://nodejs.org)
2. Choose LTS version
3. Run installer and follow prompts
4. Verify installation:
   ```powershell
   node --version
   npm --version
   ```

**macOS:**
```bash
brew install node
```

**Linux (Ubuntu):**
```bash
sudo apt-get install nodejs npm
```

### Step 2: Clone or Create Project

Navigate to your projects directory:
```bash
cd ~/Desktop/"Uganda Education Bridge"
```

### Step 3: Install Dependencies

```bash
cd uganda-education-bridge
npm install
```

This installs:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Axios
- ESLint

### Step 4: Configure Environment

Create `.env.local`:
```bash
cp .env.example .env.local
```

Edit `.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Step 5: Run Development Server

```bash
npm run dev
```

Output:
```
- Local:        http://localhost:3000
- Environments: Listening on 0.0.0.0:3000
```

### Step 6: Open in Browser

Visit: [http://localhost:3000](http://localhost:3000)

## First Run Checklist

- [ ] Homepage loads with all sections
- [ ] Navigation menu works
- [ ] Mobile hamburger menu responds
- [ ] All links are clickable
- [ ] No console errors
- [ ] Styling looks correct

## Verify Pages

Visit each section to verify:

```
http://localhost:3000/              # Homepage
http://localhost:3000/schools       # Schools
http://localhost:3000/bursaries     # Bursaries
http://localhost:3000/market        # Marketplace
http://localhost:3000/jobs          # Jobs
http://localhost:3000/activities    # Activities
http://localhost:3000/pastpapers    # Past Papers
http://localhost:3000/agents        # Agents
http://localhost:3000/suggestion    # Feedback
```

## Troubleshooting

### Issue: Port 3000 already in use

```bash
# Kill process on port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux:
lsof -ti:3000 | xargs kill -9
```

### Issue: npm install fails

```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules
rm -rf node_modules
rm package-lock.json

# Reinstall
npm install
```

### Issue: TypeScript errors

```bash
# Check types
npm run type-check

# Fix TypeScript
npm install --save-dev typescript@latest
```

### Issue: Styling not applied

```bash
# Rebuild Tailwind
npm install -D tailwindcss@latest postcss autoprefixer

# Clear Next.js cache
rm -rf .next

# Start again
npm run dev
```

## Building for Production

```bash
# Build
npm run build

# Start production server
npm start
```

### Build Output

```
Route (app)                              Size     First Load JS
┌ ○ /                                   ...      ...
├ ○ /404                                ...      ...
├ ○ /agents                             ...      ...
├ ○ /bursaries                          ...      ...
├ ○ /jobs                               ...      ...
├ ○ /market                             ...      ...
├ ○ /pastpapers                         ...      ...
├ ○ /schools                            ...      ...
└ ○ /suggestion                         ...      ...
```

## Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
# Follow prompts
```

### Deploy to Netlify

```bash
# Build locally
npm run build

# Create netlify.toml
[build]
  command = "npm run build"
  functions = "out/.next/serverless"
  publish = "out"
```

### Environment Variables for Production

Set in your hosting platform:
```
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
```

## Development Workflow

### Code Quality

```bash
# Lint code
npm run lint

# Type check
npm run type-check
```

### File Structure Tips

- Place new pages in `app/pagename/page.tsx`
- Create reusable components in `components/`
- API services in `services/`
- Styles in `app/globals.css` for global, or inline with Tailwind

### Adding New Pages

1. Create directory: `app/newpage/`
2. Create `page.tsx`:

```typescript
'use client'

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import HeroSection from '@/components/HeroSection'
import Section from '@/components/Section'

export default function NewPage() {
  return (
    <main>
      <Navbar />
      <HeroSection title="Page Title" subtitle="Subtitle" />
      <Section title="Section Title">
        {/* Content here */}
      </Section>
      <Footer />
    </main>
  )
}
```

### Adding New Components

1. Create `components/NewComponent.tsx`:

```typescript
interface NewComponentProps {
  title: string
}

const NewComponent = ({ title }: NewComponentProps) => {
  return <div>{title}</div>
}

export default NewComponent
```

## API Integration

### Example: Fetch Data

```typescript
import { schoolService } from '@/services/schoolService'

const [schools, setSchools] = useState([])

useEffect(() => {
  const fetchData = async () => {
    const data = await schoolService.getAll()
    setSchools(data)
  }
  fetchData()
}, [])
```

### Example: Create Service

Create `services/newService.ts`:

```typescript
import api from './api'

export const newService = {
  getAll: async () => {
    const response = await api.get('/endpoint')
    return response.data
  },
}
```

## Testing

To add tests:

```bash
npm install -D @testing-library/react @testing-library/jest-dom jest
```

Create `__tests__/page.test.tsx`:

```typescript
import { render, screen } from '@testing-library/react'
import Home from '@/app/page'

test('renders home page', () => {
  render(<Home />)
  expect(screen.getByText(/Uganda Education Bridge/i)).toBeInTheDocument()
})
```

## Performance Optimization

- Images: Use `next/image` for automatic optimization
- Code splitting: Built-in with Next.js
- Lazy loading: Use `dynamic()` for heavy components
- Caching: Configure in `next.config.js`

## Security Features

- XSS Protection: React escapes by default
- CSRF Protection: Add tokens in forms when needed
- Environment Variables: Keep sensitive data in `.env.local`
- HTTPS: Use in production
- Headers: Configure in `next.config.js`

## Maintenance

### Update Dependencies

```bash
# Check for updates
npm outdated

# Update all
npm update

# Update specific
npm install package@latest
```

### Monitor Performance

- Use Next.js Analytics
- Check Core Web Vitals
- Monitor API response times

## Getting Help

1. Check [Next.js Documentation](https://nextjs.org/docs)
2. Review error messages in console
3. Check GitHub issues
4. Contact support team

## Next Steps

1. Setup backend (FastAPI/Python)
2. Connect to real database (PostgreSQL)
3. Implement authentication (JWT)
4. Add payment processing
5. Deploy to production

---

**Happy Coding! 🚀**
