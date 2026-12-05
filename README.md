# Investor Sentiment Timeline

A comprehensive financial SaaS application for tracking and analyzing investor sentiment for IPOs and public companies. Built with Next.js 14, featuring real-time sentiment analysis, interactive dashboards, and personalized news feeds.

## 🚀 Features

- **Real-Time Sentiment Analysis**: Track investor sentiment across news, social media, and market data
- **Interactive Dashboards**: Visualize sentiment trends with beautiful, responsive charts
- **Personalized News Feed**: Curated news based on your industry interests and portfolio
- **Company Analytics**: Detailed sentiment analysis for individual stocks and IPOs
- **Dark/Light Mode**: Fully responsive design with theme switching
- **Accessibility**: WCAG 2.1 compliant with keyboard navigation and screen reader support

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS v4
- **Charts**: Recharts
- **Icons**: Lucide React
- **Theme**: next-themes
- **Font**: Montserrat (Google Fonts)
- **TypeScript**: Full type safety

## 📦 Installation

### Using the shadcn CLI (Recommended)

\`\`\`bash
npx shadcn@latest init
\`\`\`

Follow the prompts and select this project when asked.

### Manual Installation

1. **Clone or download the project**
   \`\`\`bash
   git clone <repository-url>
   cd investor-sentiment-timeline
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   \`\`\`

3. **Run the development server**
   \`\`\`bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   \`\`\`

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Design System

### Color Palette

The application uses a carefully crafted color palette optimized for financial data visualization:

**Dark Theme (Default)**
- Primary Background: `#37353E`
- Panel Background: `#44444E`
- Accent Color: `#715A5A`
- Text Color: `#D3DAD9`

**Light Theme**
- Primary Background: `#FAFAFA`
- Panel Background: `#FFFFFF`
- Accent Color: `#8B7355`
- Text Color: `#2C2A33`

**Sentiment Colors**
- Positive: `#00A86B` (Green)
- Negative: `#D9534F` (Red)
- Neutral: `#6B7280` (Gray)

### Typography

- **Primary Font**: Montserrat (Google Fonts)
- **Fallbacks**: system-ui, sans-serif
- **Font Weights**: 400, 500, 600, 700

## 📁 Project Structure

\`\`\`
├── app/                    # Next.js App Router pages
│   ├── dashboard/         # Main dashboard
│   ├── feed/             # News feed
│   ├── stock/[ticker]/   # Individual stock pages
│   ├── profile/          # User profile
│   ├── onboarding/       # User onboarding flow
│   └── layout.tsx        # Root layout
├── components/           # Reusable React components
│   ├── navbar.tsx       # Navigation bar
│   ├── sidebar.tsx      # Sidebar navigation
│   ├── sentiment-graph.tsx
│   ├── company-selector.tsx
│   ├── news-card.tsx
│   └── ...
├── data/                # Mock data and types
│   └── mock.json        # Sample data for development
├── lib/                 # Utility functions
│   └── utils.ts         # Common utilities
└── public/              # Static assets
\`\`\`

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file in the root directory:

\`\`\`env
# TODO: Add when integrating Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_key
CLERK_SECRET_KEY=your_clerk_secret

# TODO: Add when connecting to real API
NEXT_PUBLIC_API_URL=your_api_url
API_SECRET_KEY=your_api_secret
\`\`\`

### Tailwind Configuration

The project uses Tailwind CSS v4 with custom configuration in `app/globals.css`. Key customizations include:

- Custom color palette mapped to CSS variables
- Dark/light theme support
- Custom font configuration
- Accessibility improvements
- Print styles

## 🔌 Integration Guide

### Adding Clerk Authentication

1. **Install Clerk**
   \`\`\`bash
   npm install @clerk/nextjs
   \`\`\`

2. **Update `app/layout.tsx`**
   \`\`\`tsx
   import { ClerkProvider } from '@clerk/nextjs'
   
   export default function RootLayout({ children }) {
     return (
       <ClerkProvider>
         {/* existing layout */}
       </ClerkProvider>
     )
   }
   \`\`\`

3. **Replace auth placeholders**
   - Update `components/navbar.tsx` to use `<UserButton />`
   - Add sign-in/sign-up pages
   - Protect routes with `auth()` middleware

### Connecting Real API

1. **Replace mock data imports**
   \`\`\`tsx
   // Replace this
   import mockData from '@/data/mock.json'
   
   // With API calls
   const { data } = await fetch('/api/companies')
   \`\`\`

2. **Add API routes**
   \`\`\`tsx
   // app/api/sentiment/[ticker]/route.ts
   export async function GET(request, { params }) {
     // Fetch real sentiment data
   }
   \`\`\`

3. **Update data fetching**
   - Use SWR for client-side data fetching
   - Implement proper error handling
   - Add loading states

## 🎯 Customization

### Changing Colors

Update the CSS variables in `app/globals.css`:

\`\`\`css
:root {
  --background: #your-color;
  --foreground: #your-color;
  /* ... other colors */
}
\`\`\`

### Changing Fonts

1. **Update `app/layout.tsx`**
   \`\`\`tsx
   import { Cute_Font as YourFont } from 'next/font/google'
   
   const yourFont = YourFont({ subsets: ['latin'] })
   \`\`\`

2. **Update `app/globals.css`**
   \`\`\`css
   :root {
     --font-sans: 'YourFont', system-ui, sans-serif;
   }
   \`\`\`

### Adding New Components

Follow the existing component patterns:

\`\`\`tsx
// components/your-component.tsx
"use client"

import { cn } from "@/lib/utils"

interface YourComponentProps {
  // Define props
}

export function YourComponent({ ...props }: YourComponentProps) {
  return (
    <div className={cn("base-styles", props.className)}>
      {/* Component content */}
    </div>
  )
}
\`\`\`

## 🧪 Testing

### Running Tests

\`\`\`bash
npm run test
# or
npm run test:watch
\`\`\`

### Example Test

\`\`\`tsx
// __tests__/components/search-bar.test.tsx
import { render, screen } from '@testing-library/react'
import { SearchBar } from '@/components/search-bar'

describe('SearchBar', () => {
  it('renders search input', () => {
    render(<SearchBar />)
    expect(screen.getByPlaceholderText(/search companies/i)).toBeInTheDocument()
  })
})
\`\`\`

## 📱 Responsive Design

The application is fully responsive with breakpoints:

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

Key responsive features:
- Collapsible sidebar on mobile
- Adaptive grid layouts
- Touch-friendly interactions
- Optimized typography scaling

## ♿ Accessibility

The application follows WCAG 2.1 guidelines:

- **Keyboard Navigation**: Full keyboard support
- **Screen Readers**: Proper ARIA labels and roles
- **Color Contrast**: Meets AA standards
- **Focus Management**: Visible focus indicators
- **Reduced Motion**: Respects user preferences

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
2. **Connect to Vercel**
3. **Deploy automatically**

### Manual Deployment

\`\`\`bash
npm run build
npm start
\`\`\`

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For support and questions:

- **Documentation**: Check this README and inline comments
- **Issues**: Create a GitHub issue
- **Email**: support@investor-sentiment-timeline.com

## 🔄 Changelog

### v1.0.0 (Current)

- Initial release with core features
- Dashboard with sentiment analysis
- News feed and filtering
- User profile management
- Dark/light theme support
- Full responsive design
- Accessibility compliance

---

**Built with ❤️ using Next.js 14 and Tailwind CSS**
