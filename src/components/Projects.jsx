import ProjectItem from "./ProjectItem";

const projects = [
  {
    number: "01",
    category: "Full-stack application",
    title: "Property Booking Manager",
    description: "A full-stack property-management application built with Next.js, TypeScript and Supabase, focused on authentication, structured data, and a clear workflow for managing property information.",
    img: "/assets/promanage.png",
    techStack: ["Next.js", "TypeScript", "Supabase"],
    liveUrl: "https://property-booking-manager.vercel.app/",
    repoUrl: "https://github.com/gox1997/property-booking-manager",
    featured: true,
  },
  {
    number: "02",
    category: "Real-time web application",
    title: "Chat Application",
    description: "A browser-based messaging project exploring real-time communication and a responsive chat interface with Scaledrone.",
    img: "/assets/scaledrone.png",
    techStack: ["Next.js", "Tailwind CSS", "Scaledrone"],
    liveUrl: "https://chat-app-scaledrone-six.vercel.app/",
    repoUrl: "https://github.com/gox1997/chat-app-scaledrone",
  },
  {
    number: "03",
    category: "Frontend application",
    title: "E-commerce Interface",
    description: "A responsive storefront concept focused on product discovery, clear page structure and core shopping interactions.",
    img: "/assets/shop-screenshot.png",
    techStack: ["React", "Vite", "Tailwind CSS"],
    liveUrl: "https://ecommerce-app-virid-two.vercel.app/",
    repoUrl: "https://github.com/gox1997/ecommerce-app",
  },
  {
    number: "04",
    category: "API-driven application",
    title: "Weather Dashboard",
    description: "A compact weather application that connects a clean interface with live forecast information.",
    img: "/assets/weather-app_screenshot.png",
    techStack: ["React", "Vite", "JavaScript"],
    liveUrl: "https://weather-app-alpha-virid-50.vercel.app/",
    repoUrl: "https://github.com/gox1997/weather-app",
  },
];

const Projects = () => (
  <section id="projects" className="section bg-[var(--paper)]">
    <div className="container-wide">
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <span className="section-kicker">Selected work / 2024—2026</span>
          <h2 className="section-title">A few things I&apos;ve built.</h2>
        </div>
        <p className="section-copy max-w-[390px] md:pb-1">A selection of personal projects where I put modern web technologies into practice and learn by building.</p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-2">
        {projects.map((project) => <ProjectItem key={project.number} {...project} />)}
      </div>
    </div>
  </section>
);

export default Projects;