import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Hero/Hero";
import About from "../../components/About/About";
import Expertise from "../../components/Expertise/Expertise.tsx";
import Projects from "../../components/Projects/Projects";
import Experience from "../../components/Experience/Experience";
import Research from "../../components/Research/Research";
import Contact from "../../components/Contact/Contact";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Expertise />
      <Projects />
      <Experience />
      <Research />
      <Contact />
    </>
  );
}

export default Home;