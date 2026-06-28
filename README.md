# FloraVision — Product Listing Page

A pixel-matched recreation of the FloraVision plant-shop landing page from the
provided Figma file, built with Next.js (App Router), TypeScript, and Tailwind CSS.

Live demo: _add your Vercel URL here after deploying_

## Tech stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** for styling
- **next/font** for Poppins / Inter / Caveat (no external font CDN calls)
- **next/image** for optimized, responsive images

No UI kits (Bootstrap, MUI, Ant Design) are used, per the test requirements.

## Project structure

```
src/
  app/
    layout.tsx        # root layout, font loading, metadata
    page.tsx           # composes all sections into the page
    globals.css         # base styles, bracket-title + blob-card utilities
  components/
    Navbar.tsx          # logo, nav links, icons, mobile drawer
    HeroBanner.tsx       # heading, CTA buttons, floating cards
    SectionTitle.tsx     # reusable bracket-decorated heading
    PlantCard.tsx         # reusable product card (wide + grid variants)
    TrendingPlants.tsx     # "Our Trendy plants" section
    TopSellingPlants.tsx    # "Our Top Selling Plants" grid
    TestimonialCard.tsx      # reusable review card with star rating
    CustomerReviews.tsx       # "Customer Review" section
    O2Section.tsx              # "Our Best o2" featured carousel card
    Footer.tsx                  # brand, quick links, newsletter, socials
    Button.tsx                   # shared button (outline / solid / icon)
  data/
    plants.ts                     # all copy + product data, kept out of components
```

## Getting started

### Prerequisites

- Node.js 18.18 or newer
- npm (comes with Node)

### Install & run locally

```bash
# 1. Clone the repo
git clone <your-repo-url>
cd floravision

# 2. Install dependencies
npm install

# 3. Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production build

```bash
npm run build
npm run start
```

### Linting

```bash
npm run lint
```

## Notes on the implementation

- **Components are prop-driven.** `PlantCard` takes a `variant` (`"wide"` for the
  trending section, `"grid"` for top-selling) and an `imageSide` prop so the same
  component renders both alternating trending layouts and the 3-column grid.
  `SectionTitle` takes an `accent` prop (`"gold"` or `"leaf"`) to switch the bracket
  color between sections, matching the Figma file exactly (gold for most section
  titles, green for "Our Best o2").
- **Responsiveness** is handled with Tailwind breakpoints (`sm`, `lg`) and tested
  down to a 320px viewport — the grid collapses to a single column, the nav
  collapses into a slide-in drawer, and the hero stacks vertically.
- **Accessibility**: semantic landmarks (`header`, `main`, `nav`, `footer`),
  `alt` text on all images, visible focus rings (`:focus-visible`), `aria-label`s
  on icon-only buttons, and `prefers-reduced-motion` support.
- **Product images** are sourced from Unsplash (royalty-free) rather than
  re-exported from the Figma file, since the Figma export only provides a
  flattened page render without isolated/transparent product assets.

## Deployment (Vercel)

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Framework preset: **Next.js** (auto-detected). No environment variables needed.
4. Click **Deploy**.

The site is fully static/SSR-able with no backend dependency, so deployment is a
single click once the repo is connected.
