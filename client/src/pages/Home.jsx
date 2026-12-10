import Hero from "../components/hero/Hero";
import About from "../components/about/About";
import Journey from "../components/journey/Journey";
import Projects from "../components/projects/Projects";
import Skills from "../components/skills/Skills";
import Contact from "../components/contact/Contact";

function Home() {
  return (
    <main className="overflow-hidden">
      <Hero />
      <About />
      <Journey />
      <Projects />
      <Skills />
      <Contact />
    </main>
  );
}

export default Home;