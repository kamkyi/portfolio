import About from "./components/About";
import Contact from "./components/Contact";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Expertise from "./components/Expertise";
import GitHubDashboard from "./components/GitHubDashboard";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";

function App() {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Expertise />
        <GitHubDashboard />
        <Education />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}

export default App;
