import Sidenav from "./components/Sidenav";
import Main from "./components/Main";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Work from "./components/Work";
import Contact from "./components/Contact";
import ProjectDetail from "./components/ProjectDetail";
import { useEffect } from "react";

function App() {
  useEffect(() => {
    const scrollToHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;

      window.requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ block: "start" });
      });
    };

    scrollToHash();
    window.addEventListener("hashchange", scrollToHash);
    return () => window.removeEventListener("hashchange", scrollToHash);
  }, []);

  const projectMatch = window.location.pathname.match(/^\/projects\/([^/]+)\/?$/);
  const projectSlug = projectMatch?.[1];

  return (
    <div className="site-shell">
      <Sidenav />
      {projectSlug ? (
        <ProjectDetail slug={projectSlug} />
      ) : (
        <main>
          <Main />
          <Projects />
          <Skills />
          <Work />
          <Contact />
        </main>
      )}
      <footer className="border-t border-[var(--line)] py-6">
        <div className="container-wide flex flex-col gap-2 text-xs text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Goran Škaljac</span>
          <span>Designed with intention. Built with React & Vite.</span>
        </div>
      </footer>
    </div>
  );
}

export default App;