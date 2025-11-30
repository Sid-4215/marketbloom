'use client'

import { useEffect } from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import Services from '../components/Services'
import Portfolio from '../components/Portfolio'
import Pricing from '../components/Pricing'
import Process from '../components/Process'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

export default function Home() {
  useEffect(() => {
    // Fade-in effects
    const fadeEls = document.querySelectorAll(".fade-in");
    const handleFade = () => {
      const triggerBottom = window.innerHeight * 0.85;
      fadeEls.forEach((el) => {
        if (el.getBoundingClientRect().top < triggerBottom) {
          el.classList.add("visible");
        }
      });
    };

    window.addEventListener("scroll", handleFade);
    window.addEventListener("load", handleFade);

    return () => {
      window.removeEventListener("scroll", handleFade);
      window.removeEventListener("load", handleFade);
    };
  }, []);

  return (
    <>
      <div className="bg-orbits"></div>
      <div className="glow"></div>
      <div className="glow-bottom"></div>

      <Header />
      
      <main>
        <Hero />
        <Services />
        <Portfolio />
        <Pricing />
        <Process />
        <Contact />
      </main>

      <Footer />
    </>
  )
}