import Footer from "./components/layout/Footer";
import Nav from "./components/layout/Nav";
import About from "./components/sections/About";
import Contact from "./components/sections/Contact";
import Education from "./components/sections/Education";
import Experience from "./components/sections/Experience";
import Hero from "./components/sections/Hero";
import Projects from "./components/sections/Projects";
import Skills from "./components/sections/Skills";
import Testimonials from "./components/sections/Testimonials";

const App = () => (
  <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Nav />
    <main id="main">
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Testimonials />
      <Contact />
    </main>
    <Footer />
  </>
);

export default App;
