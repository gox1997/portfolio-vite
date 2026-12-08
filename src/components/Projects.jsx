import ProjectItem from "./ProjectItem";

const Projects = () => {
    return (
        <div
            id="projects"
            className="flex flex-col items-center justify-center mx-auto px-4 mb-16 max-w-7xl min-h-screen"
        >
            <h1 className="text-4xl font-bold text-center text-[#001b5e] p-4">
                Projects
            </h1>

            <p className="max-w-2xl text-center text-xl text-gray-600 mb-12">
                Explore my frontend development journey through these projects.
                From real-time applications to responsive components, each
                project demonstrates my growing expertise in modern web
                technologies.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                <a
                    href="https://property-booking-manager.vercel.app/"
                    target="_blank"
                >
                    <ProjectItem
                        img="/assets/promanage.png"
                        title="Property booking manager "
                        description="A property-management app."
                        techStack={["Next.js", "TypeScript", "Supabase"]}
                    />
                </a>

                <a
                    href="https://chat-app-scaledrone-six.vercel.app/"
                    target="_blank"
                >
                    <ProjectItem
                        img="/assets/scaledrone.png"
                        title="Chat app"
                        description="Real-time messaging application with Scaledrone"
                        techStack={["Next.js", "Tailwind"]}
                    />
                </a>
                <a
                    href="https://ecommerce-app-virid-two.vercel.app/"
                    target="_blank"
                >
                    <ProjectItem
                        img="/assets/shop-screenshot.png"
                        title="E-commerce App"
                        description="Responsive e-commerce application with product listings and cart functionality"
                        techStack={["Vite", "Tailwind"]}
                    />
                </a>

                <a
                    href="https://weather-app-git-main-goranskaljac97gmailcoms-projects.vercel.app/"
                    target="_blank"
                >
                    <ProjectItem
                        img="/assets/weather-app_screenshot.png"
                        title="Weather App"
                        description="Responsive weather application"
                        techStack={["Vite", "Tailwind"]}
                    />
                </a>
            </div>
        </div>
    );
};

export default Projects;
