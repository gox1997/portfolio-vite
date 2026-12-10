# Goran Škaljac — Web Developer Portfolio

A responsive developer portfolio built with **React 18, Vite 5 and Tailwind CSS 3**. The site presents selected work as engineering case studies, with emphasis on implementation details, technical decisions, verification evidence and honest project boundaries.

**Live portfolio:** https://portfolio-vite-dun.vercel.app/

## Purpose

This portfolio is designed to explain the engineering behind each project—not simply display a collection of screenshots. Visitors can explore the applications, understand their main workflows, review architecture and data relationships, and inspect the reasoning behind selected implementation decisions.

## Selected work

| Project | Focus | Technologies |
| --- | --- | --- |
| [Property Booking Manager](https://property-booking-manager.vercel.app/) | Full-stack property and booking management | Next.js, React, TypeScript, Supabase, PostgreSQL |
| [Chat Application](https://chat-app-scaledrone-six.vercel.app/) | Real-time messaging prototype | Next.js, React, Scaledrone |
| [E-commerce Interface](https://ecommerce-app-virid-two.vercel.app/) | Storefront and client-side shopping flows | React, Vite, React Router, Tailwind CSS |
| [Weather Dashboard](https://weather-app-git-main-goranskaljac97gmailcoms-projects.vercel.app/) | Current weather and forecast interface | React, Vite, JavaScript, OpenWeather API |

Each project has a dedicated case-study route:

- `/projects/property-booking-manager`
- `/projects/chat-application`
- `/projects/e-commerce-interface`
- `/projects/weather-dashboard`

## Features

- Responsive layout for desktop, tablet and mobile.
- Four detailed project case studies with problem framing, workflows, architecture, trade-offs and limitations.
- Project screenshot gallery with keyboard navigation, Escape-to-close, focus restoration and reduced-motion support.
- Property Booking Manager case study with real application screenshots and links to repository-level test, CI and database evidence.
- Contact and professional profile links.
- Search metadata, Open Graph and Twitter card tags, Person structured data, sitemap and crawler directives.

## Technology

**Runtime and UI**
- React 18
- Vite 5
- JavaScript (ES modules)
- Tailwind CSS 3
- React Icons

**Developer tooling**
- ESLint 9
- npm
- Git and GitHub
- Vercel

## Run locally

### Requirements

- Node.js 20 or newer
- npm

### Install and start

```bash
git clone https://github.com/gox1997/portfolio-vite.git
cd portfolio-vite
npm install
npm run dev
```

Vite prints the local development URL in the terminal (normally `http://localhost:5173`).

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create the production bundle in `dist/` |
| `npm run preview` | Preview the production build locally |

Before opening a pull request, run:

```bash
npm run lint
npm run build
```

## Repository structure

```text
.
├── public/
│   ├── assets/                 # Static images and favicon
│   ├── robots.txt              # Crawler directives
│   └── sitemap.xml             # Public portfolio routes
├── src/
│   ├── components/             # Page sections and project case studies
│   ├── App.jsx                 # Home and project route selection
│   ├── index.css               # Design system and responsive styling
│   └── main.jsx                # React application entry point
├── index.html                  # Initial document metadata and JSON-LD
├── package.json
├── vercel.json                 # SPA route rewrites
└── README.md
```

## Routing and deployment

The project uses Vite and client-side route selection for case-study pages. Vercel rewrites direct requests to the application entry point so nested project URLs can load and refresh.

The production site is deployed at `https://portfolio-vite-dun.vercel.app/`. If the domain changes, update the canonical URL, Open Graph URLs, structured data, sitemap and robots references together.

## Project-page prerendering

The production build runs a small Node.js post-build step after Vite. It writes a static `dist/projects/<slug>/index.html` for each case study, with route-specific title, description, canonical URL, Open Graph and Twitter metadata, plus `CreativeWork` structured data. Each generated route also contains a concise no-JavaScript fallback. The React application continues to hydrate on the same project URL.

This makes social-preview metadata available in the initial HTML response instead of relying on a client-side React effect. The page body itself is still rendered by the client application; this is static metadata prerendering, not full React server-side rendering.

## Screenshot viewer interactions

The Property Booking Manager gallery includes a responsive image viewer. On touch devices, visitors can pinch to zoom, drag a zoomed image to inspect details, double-tap/double-click to toggle zoom, and swipe horizontally to move between screenshots when the image is at its fitted size. Desktop users retain the close button, previous/next controls and keyboard navigation. Reduced-motion preferences are respected.

## Accessibility

- Semantic page landmarks and heading structure.
- Descriptive alternative text for meaningful project screenshots.
- Keyboard-operable screenshot viewer with Escape and arrow-key support.
- Focus restoration after the image viewer closes.
- Visible focus indicators and reduced-motion handling.
- Responsive layouts and readable typography.

## SEO notes

- Descriptive title and meta description for the portfolio homepage.
- Canonical homepage URL and social-sharing metadata.
- Schema.org `Person` structured data.
- XML sitemap and `robots.txt`.
- Project-specific title, description, canonical URL and social metadata are updated when a case-study route is opened.

**Rendering limitation:** this is a client-rendered Vite single-page application. Project metadata is updated after React loads. Search engines that render JavaScript can process it, but some social-preview crawlers and limited crawlers may only read the initial HTML. Prerendering each case-study route is the next major SEO improvement.

## Project integrity

This is an independently developed portfolio and a record of ongoing learning through practical projects. Case studies distinguish implemented functionality from future production recommendations; they do not imply commercial operation or independent security certification.

## Contact

- **GitHub:** https://github.com/gox1997
- **LinkedIn:** https://www.linkedin.com/in/goran-%C5%A1kaljac-0167432b4
- **Location:** Zagreb, Croatia
