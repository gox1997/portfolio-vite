import Sidenav from "./components/Sidenav";
import Main from "./components/Main";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Work from "./components/Work";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="site-shell">
      <Sidenav />
      <main>
        <Main />
        <Projects />
        <Skills />
        <Work />
        <Contact />
      </main>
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