import { FiArrowLeft, FiArrowUpRight, FiGithub } from "react-icons/fi";

const projects = {
  "property-booking-manager": {
    number: "01",
    type: "Featured full-stack case study",
    title: "Property Booking Manager",
    summary: "A property-management application for managing accommodation properties, guest records and bookings from one dashboard.",
    image: "/assets/promanage.png",
    live: "https://property-booking-manager.vercel.app/",
    repo: "https://github.com/gox1997/property-booking-manager",
    stack: ["Next.js 16", "React 19", "TypeScript", "Supabase Auth", "PostgreSQL", "Zod", "Vitest"],
    overview: "The project brings three related parts of a small property-management workflow into one application: properties, guests and bookings. The challenge is not simply displaying records; the data relationships, user access and booking dates must remain consistent as records are created and changed.",
    architecture: [
      ["Application layer", "Next.js App Router with Server Components for data loading and Server Actions for mutations."],
      ["Identity and sessions", "Supabase Auth with email/password and Google OAuth. The SSR cookie flow is refreshed through the Next.js proxy and the OAuth callback exchanges the PKCE authorization code."],
      ["Validation and authorization", "Zod validates action inputs; protected Server Actions verify the current user; PostgreSQL RLS applies owner-level access rules."],
      ["Relational data", "PostgreSQL stores properties, guests and bookings. Composite foreign keys keep related records within the same user account."]
    ],
    data: "The database is modelled around properties, guests and bookings. A booking references both a property and a guest, while composite foreign keys include user_id to prevent a booking from connecting to another user's records. Owner-scoped indexes support common lookups, CHECK constraints protect basic data invariants, and timestamp triggers maintain updated_at.",
    decisions: [
      ["RLS is not replaced by UI checks", "The interface can guide the user, but access control belongs at the data boundary. RLS policies scope reads and writes to auth.uid(), while protected server actions independently verify the signed-in user."],
      ["The database is the final booking guard", "The application performs an overlap lookup first so it can return a clear message in the common case. That check alone has a race condition: two concurrent requests could both pass it. A PostgreSQL exclusion constraint on the property and half-open date range [check_in, check_out) is the authoritative protection."],
      ["Cancelled bookings release dates", "The exclusion constraint applies only to bookings whose status is not cancelled. Restoring a cancelled booking is checked again, and the same database constraint remains the final guard."],
      ["Calculate totals on the server", "The booking total is derived from the property's nightly rate and the number of nights, rather than trusting a price supplied by the browser."]
    ],
    verification: "The repository includes Vitest unit tests for date-overlap, monthly-revenue and safe-redirect helpers. Its GitHub Actions workflow is configured to run linting, TypeScript checks, unit tests and a production build. These are automated project checks—not a claim of independent security certification or production-scale testing.",
    learning: "This project made the boundary between interface behaviour and system guarantees much clearer to me. A client-side check improves feedback, but it cannot guarantee correctness under concurrent requests. Likewise, hiding another user's data in the UI is not authorization: the database must enforce ownership. Designing the data model, server actions and RLS policies together is what makes the workflow coherent."
  },
  "chat-application": {
    number: "02",
    type: "Real-time web application",
    title: "Chat Application",
    summary: "A browser-based messaging project built to explore real-time communication and a responsive chat interface.",
    image: "/assets/scaledrone.png",
    live: "https://chat-app-scaledrone-six.vercel.app/",
    repo: "https://github.com/gox1997/chat-app-scaledrone",
    stack: ["Next.js", "React", "Tailwind CSS", "Scaledrone"],
    overview: "The project focuses on a simple browser-based chat experience. Its purpose was to move beyond static page rendering and explore how a web interface connects to a real-time messaging service.",
    focus: [
      ["Real-time interaction", "Connect a browser interface to Scaledrone for message exchange."],
      ["Interface clarity", "Keep the conversation view and message composition flow straightforward."],
      ["Responsive presentation", "Make the chat interface usable across common screen sizes."]
    ],
    learning: "This project introduced me to the difference between rendering data already available to a page and handling information that can arrive asynchronously while the user is interacting with it."
  },
  "e-commerce-interface": {
    number: "03",
    type: "Frontend application",
    title: "E-commerce Interface",
    summary: "A responsive storefront with product discovery, filtering, cart and favourites, and a multi-step checkout flow.",
    image: "/assets/shop-screenshot.png",
    live: "https://ecommerce-app-virid-two.vercel.app/",
    repo: "https://github.com/gox1997/ecommerce-app",
    stack: ["React", "Vite", "React Router", "Tailwind CSS", "Context API", "localStorage"],
    overview: "The goal was to build a storefront that covers more than a product grid: users can discover products, narrow results, save favourites, manage a cart and move through a multi-step checkout experience.",
    focus: [
      ["Product discovery", "Search, category filters, price range and sorting help users narrow the catalogue."],
      ["Shared application state", "React Context coordinates cart and favourites state across the interface."],
      ["Persistence", "Cart and favourites are saved in localStorage so they remain available after a refresh."],
      ["Checkout flow", "A multi-step shipping, payment and review sequence includes form validation and an order confirmation/history experience."]
    ],
    decisions: [
      ["Keep shared state in one place", "The cart and favourites are cross-page concerns, so Context provides a common state layer instead of duplicating state in individual screens."],
      ["Persist browser-owned state locally", "For this frontend project, localStorage keeps cart and favourites between visits without introducing a backend dependency. This is a deliberate scope boundary, not server-side order persistence."]
    ],
    learning: "The project helped me think about state that spans multiple routes, persistence boundaries and how a sequence of small interactions becomes an end-to-end shopping flow."
  },
  "weather-dashboard": {
    number: "04",
    type: "API-driven application",
    title: "Weather Dashboard",
    summary: "A weather application for city search, current conditions and a five-day forecast.",
    image: "/assets/weather-app_screenshot.png",
    live: "https://weather-app-alpha-virid-50.vercel.app/",
    repo: "https://github.com/gox1997/weather-app",
    stack: ["React", "Vite", "JavaScript", "Tailwind CSS", "OpenWeather API"],
    overview: "The application lets a user search for a city and view current weather details alongside a five-day forecast. It also keeps a short list of recent city searches for quick retrieval.",
    focus: [
      ["API-driven data", "Retrieve current conditions and forecast information from the OpenWeather API."],
      ["Efficient requests", "The project uses Promise.all to request related weather data in parallel."],
      ["Recent searches", "Keep the five most recent city searches in local browser storage."],
      ["Accessible interface", "Use semantic HTML and ARIA labels in the search and information interface."]
    ],
    decisions: [
      ["Keep API credentials out of source control", "The API key is supplied through a Vite environment variable rather than being committed as a literal in the application source."]
    ],
    learning: "This project gave me practical experience connecting a React interface to an external API, coordinating multiple asynchronous requests and presenting changing data in a compact, responsive layout."
  }
};

const ProjectDetail = ({ slug }) => {
  const project = projects[slug];

  if (!project) {
    return (
      <main className="container-wide min-h-[70vh] py-32">
        <p className="case-study-label">Project not found</p>
        <h1 className="mt-4 font-[var(--display)] text-4xl font-bold text-[var(--ink)]">This project page doesn&apos;t exist.</h1>
        <a href="/#projects" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[var(--accent)]"><FiArrowLeft /> Back to projects</a>
      </main>
    );
  }

  const sections = [
    { title: "What I built", copy: project.overview },
    project.architecture && { title: "Architecture and request flow", cards: project.architecture },
    project.data && { title: "Data model and integrity", copy: project.data },
    project.focus && { title: "Implementation focus", cards: project.focus },
    project.decisions && { title: "Engineering decisions and trade-offs", cards: project.decisions },
    project.verification && { title: "Testing and verification", copy: project.verification },
    { title: "What I learned", copy: project.learning }
  ].filter(Boolean);

  return (
    <main className="pb-20 pt-24">
      <div className="container-wide">
        <a href="/#projects" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--muted)] transition-colors hover:text-[var(--accent)]"><FiArrowLeft /> All projects</a>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_.8fr] lg:items-end">
          <div>
            <p className="case-study-label">{project.number} / {project.type}</p>
            <h1 className="mt-5 max-w-3xl font-[var(--display)] text-[clamp(2.8rem,7vw,5.5rem)] font-bold leading-[1.02] tracking-[-.065em] text-[var(--ink)]">{project.title}<span className="text-[var(--accent)]">.</span></h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">{project.summary}</p>
            <ul className="mt-7 flex flex-wrap gap-2">
              {project.stack.map((item) => <li key={item} className="border border-[var(--line)] bg-[var(--surface)] px-3 py-2 font-[var(--mono)] text-[10px] text-[var(--muted)]">{item}</li>)}
            </ul>
            <div className="mt-8 flex flex-wrap gap-5">
              <a href={project.live} target="_blank" rel="noopener noreferrer" className="button-primary">Open live project <FiArrowUpRight /></a>
              <a href={project.repo} target="_blank" rel="noopener noreferrer" className="button-secondary"><FiGithub /> Source code</a>
            </div>
          </div>
          <div className="overflow-hidden border border-[var(--line)] bg-[var(--surface)]">
            <img src={project.image} alt={`${project.title} interface screenshot`} className="h-full max-h-[420px] w-full object-cover object-top" />
          </div>
        </div>
      </div>

      <div className="container-wide mt-16">
        {sections.map((section, index) => (
          <section key={section.title} className="case-study-section">
            <div className="grid gap-6 lg:grid-cols-[220px_1fr] lg:gap-16">
              <div>
                <p className="case-study-label">0{index + 1} / Case study</p>
                <h2 className="case-study-heading">{section.title}</h2>
              </div>
              <div>
                {section.copy && <p className="case-study-copy mt-0">{section.copy}</p>}
                {section.cards && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {section.cards.map(([title, copy]) => (
                      <article key={title} className="case-study-card">
                        <h3>{title}</h3>
                        <p>{copy}</p>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>
        ))}
      </div>
      <div className="container-wide mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-[var(--line)] pt-8">
        <p className="text-sm text-[var(--muted)]">Interested in the implementation?</p>
        <a href={project.repo} target="_blank" rel="noopener noreferrer" className="text-link">Explore the source on GitHub <FiArrowUpRight /></a>
      </div>
    </main>
  );
};

export default ProjectDetail;