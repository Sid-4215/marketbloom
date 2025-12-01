"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useEffect } from "react";
import Script from "next/script";
import ServiceSchema from "./schema";

<Script
  id="schema-social-post-nashik"
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(ServiceSchema) }}
/>



export default function NashikSocialMediaPostDesign() {
  useEffect(() => {
    const els = document.querySelectorAll(".fade-in");
    const reveal = () => {
      const t = window.innerHeight * 0.85;
      els.forEach((el) => el.getBoundingClientRect().top < t && el.classList.add("visible"));
    };
    window.addEventListener("scroll", reveal);
    window.addEventListener("load", reveal);
    return () => {
      window.removeEventListener("scroll", reveal);
      window.removeEventListener("load", reveal);
    };
  }, []);

  return (
    <>
    <Script
        id="schema-social-post-nashik"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ServiceSchema) }}
    />
    <Header />
    
      {/* HERO */}
      <section className="hero-section text-center fade-in py-24">
        <div className="container">
          <h1 className="section-title gradient-text">
            Social Media Post Design Service in Nashik
          </h1>
          <p className="section-subtitle max-w-2xl mx-auto mt-4">
            Premium branded designs for cafés, salons, gyms, boutiques, and
            small businesses in Nashik looking to stand out online.
          </p>

          <div className="flex justify-center gap-4 mt-8">
            <a href="https://wa.me/919876543210" className="btn btn-whatsapp">
              Chat With Us
            </a>
            <Link href="/#portfolio" className="btn btn-outline">
              See Designs
            </Link>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="fade-in py-20">
        <div className="container">
          <h2 className="section-title">Why Nashik Businesses Need Premium Posts</h2>
          <ul className="list mt-8">
            <li>More engagement with clean visual branding</li>
            <li>Perfect for Nashik’s cafés, salons, gyms & boutiques</li>
            <li>Helps you look professional instantly</li>
            <li>Consistent design increases customer trust</li>
            <li>Better visuals help attract more footfall & inquiries</li>
          </ul>
        </div>
      </section>

      {/* WHAT’S INCLUDED */}
      <section className="fade-in py-20">
        <div className="container">
          <h2 className="section-title">What You Get</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            <div className="service-card"><h3>Static Post Design</h3><p>Clean & modern visuals.</p></div>
            <div className="service-card"><h3>Carousel Design</h3><p>Informative multi-slide designs.</p></div>
            <div className="service-card"><h3>Captions</h3><p>Engaging text written for Nashik audiences.</p></div>
            <div className="service-card"><h3>Hashtags</h3><p>Local & niche-optimized.</p></div>
            <div className="service-card"><h3>Feed Aesthetic</h3><p>Organized layout for a premium feel.</p></div>
            <div className="service-card"><h3>Revisions</h3><p>Two refinement rounds.</p></div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="fade-in text-center py-20">
        <h2 className="section-title gradient-text">Get Premium Posts for Your Nashik Business</h2>
        <a href="https://wa.me/919876543210" className="btn btn-whatsapp mt-8">
          Start Now
        </a>
      </section>

      <Footer />
    </>
  );
}
