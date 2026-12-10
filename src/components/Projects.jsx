import ProjectItem from "./ProjectItem";

const projects = [
    {
        number: "01",
        slug: "property-booking-manager",
        category: "Featured / Full-stack application",
        title: "Property Booking Manager",
        description:
            "A full-stack property-management application built with Next.js, TypeScript and Supabase. It brings property, guest and booking workflows together with authenticated access and database-enforced booking integrity.",
        img: "/assets/promanage.png",
        techStack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
        liveUrl: "https://property-booking-manager.vercel.app/",
        repoUrl: "https://github.com/gox1997/property-booking-manager",
        featured: true,
    },
    {
        number: "02",
        slug: "chat-application",
        category: "Real-time web application",
        title: "Chat App",
        description:
            "A browser-based messaging project exploring real-time communication and a responsive chat interface with Scaledrone.",
        img: "/assets/scaledrone.png",
        techStack: ["Next.js", "React", "Scaledrone", "CSS Modules"],
        liveUrl: "https://chat-app-scaledrone-six.vercel.app/",
        repoUrl: "https://github.com/gox1997/chat-app-scaledrone",
    },
    {
        number: "03",
        slug: "e-commerce-interface",
        category: "Frontend app",
        title: "E-commerce Interface",
        description:
            "A responsive storefront concept focused on product discovery, clear page structure and core shopping interactions.",
        img: "/assets/shop-screenshot.png",
        techStack: ["React", "Vite", "Tailwind CSS"],
        liveUrl: "https://ecommerce-app-virid-two.vercel.app/",
        repoUrl: "https://github.com/gox1997/ecommerce-app",
    },
    {
        number: "04",
        slug: "weather-dashboard",
        category: "API-driven app",
        title: "Weather Dashboard",
        description:
            "A compact weather application that connects a clean interface with live forecast information.",
        img: "/assets/weather-app_screenshot.png",
        techStack: ["React", "Vite", "JavaScript"],
        liveUrl:
            "https://weather-app-git-main-goranskaljac97gmailcoms-projects.vercel.app/",
        repoUrl: "https://github.com/gox1997/weather-app",
    },
];

const Projects = () => (
    <section id="projects" className="section bg-[var(--paper)]">
        <div className="container-wide">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
                <div>
                    <span className="section-kicker">
                        Selected work / 2024—2026
                    </span>
                    <h2 className="section-title">
                        A few things I&apos;ve built.
                    </h2>
                </div>
                <p className="section-copy max-w-[390px] md:pb-1">
                    Personal projects that put modern web technologies into
                    practice. Open a project to explore its scope,
                    implementation and technical decisions.
                </p>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
                {projects.map((project) => (
                    <ProjectItem key={project.number} {...project} />
                ))}
            </div>
        </div>
    </section>
);

export default Projects;
