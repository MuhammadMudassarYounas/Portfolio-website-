import BookingProvider from "./components/booking/BookingProvider";
import Footer from "./components/layout/Footer";
import Nav from "./components/layout/Nav";
import About from "./components/sections/About";
import Contact from "./components/sections/Contact";
import Education from "./components/sections/Education";
import Experience from "./components/sections/Experience";
import Hero from "./components/sections/Hero";
import Highlights from "./components/sections/Highlights";
import Process from "./components/sections/Process";
import Projects from "./components/sections/Projects";
import Skills from "./components/sections/Skills";
import Testimonials from "./components/sections/Testimonials";

const App = () => (
  <BookingProvider>
    <a className="skip-link" href="#main">Skip to content</a>
    <Nav />
    <main id="main">
      <Hero />
      <Highlights />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Process />
      <Education />
      <Testimonials />
      <Contact />
    </main>
    <Footer />
  </BookingProvider>
);

export default App;
