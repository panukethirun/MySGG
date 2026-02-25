# MySGG Corporate Website

Smart Manufacturing Solutions - เว็บไซต์บริษัท MySGG

Built with **Next.js 14** + **TypeScript**

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** CSS (Custom Properties)
- **Icons:** Font Awesome 6
- **Deployment:** Vercel

## Project Structure

```
mysgg-website/
├── src/
│   ├── app/
│   │   ├── layout.tsx        # Root layout with metadata
│   │   ├── page.tsx          # Home page
│   │   └── globals.css       # Global styles
│   └── components/
│       ├── Navbar.tsx         # Navigation bar
│       ├── Hero.tsx           # Hero section
│       ├── StatsBar.tsx       # Animated statistics
│       ├── About.tsx          # About us section
│       ├── Products.tsx       # Products grid
│       ├── Services.tsx       # Services section
│       ├── InvestorRelations.tsx  # IR section
│       ├── News.tsx           # News cards
│       ├── Contact.tsx        # Contact form
│       ├── Footer.tsx         # Footer + CTA
│       ├── BackToTop.tsx      # Scroll to top button
│       └── ScrollReveal.tsx   # Scroll animation wrapper
├── public/                    # Static assets
├── package.json
├── next.config.js
├── tsconfig.json
└── vercel.json
```

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy on Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repository
4. Click **Deploy** — Vercel auto-detects Next.js!

## Features

- Responsive design (Mobile, Tablet, Desktop)
- Component-based architecture
- Animated counters with Intersection Observer
- Scroll reveal animations
- Smooth scrolling navigation
- Active nav link tracking
- Mobile hamburger menu
- Orange & Black corporate theme
