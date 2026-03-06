import React, { useEffect } from "react";
import Hero from "../components/Hero";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import { useLocation } from "react-router-dom";

const Home = () => {
  const location = useLocation();

  useEffect(() => {
    const id = location.hash?.replace("#", "");
    if (!id) return;

    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [location.hash]);

  return (
    <div className="flex min-h-screen w-full flex-col gap-18 px-6 py-3 pt-20 md:px-10">
      <section id="home" className="scroll-mt-28">
        <Hero />
      </section>
      <section id="about" className="scroll-mt-28">
        <Experience />
      </section>
      <section id="projects" className="scroll-mt-28">
        <Projects />
      </section>
      <section id="contact" className="scroll-mt-28">
        <Contact />
      </section>
      <Footer />
    </div>
  );
};

export default Home;
