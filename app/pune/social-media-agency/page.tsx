"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import Script from "next/script";
import { useEffect } from "react";
import ServiceSchema from "./schema";

export default function PuneSocialMediaAgency() {
  useEffect(() => {
    const fade = document.querySelectorAll(".fade-in");
    const reveal = () => {
      const t = window.innerHeight * 0.85;
      fade.forEach(el => {
        if (el.getBoundingClientRect().top < t) el.classList.add("visible");
      });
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
      {/* Inject schema.org JSON-LD */}
      <Script
        id="sma-pune-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ServiceSchema) }}
      />

      <Header />

      {/* HERO */}
      <section className="hero-section fade-in">
        <div className="container text-center py-24">
          <h1 className="section-title gradient-text">
            Top Social Media Agency in Pune for Small Businesses
          </h1>
          <p className="section-subtitle max-w-2xl mx-auto mt-4">
            Premium social media posts, reels, branding & websites tailored for cafés,
            salons, gyms, boutiques & all Pune-based businesses.
          </p>

          <div className="flex justify-center gap-4 mt-8">
            <a href="https://wa.me/919876543210" className="btn btn-whatsapp">
              Chat on WhatsApp
            </a>
            <Link href="/#portfolio" className="btn btn-outline">View Work</Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="fade-in">
        <div className="container py-20">
          <h2 className="section-title">What We Offer in Pune</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {[
              ["Social Media Posts", "Static & carousel posts designed for premium brand presence."],
              ["Reels Editing", "Trendy reels created using your photos/videos."],
              ["Branding & Identity", "Logo, colors, fonts and brand style guide."],
              ["Landing Pages", "High-converting modern landing pages."],
              ["Monthly Management", "End-to-end posting & strategy (optional)."],
              ["Content Ideas", "Ideas tailored to Pune’s business niches."]
            ].map(([title, desc], i) => (
              <div className="service-card" key={i}>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY PUNE BUSINESSES CHOOSE US */}
      <section className="fade-in">
        <div className="container py-20">
          <h2 className="section-title">Why Pune Businesses Choose MarketBloom</h2>
          <ul className="list mt-8">
            <li>Affordable pricing for small businesses</li>
            <li>Premium branding-level quality</li>
            <li>Fast delivery of posts & reels</li>
            <li>Custom ideas based on Pune market trends</li>
            <li>WhatsApp-first communication</li>
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="fade-in text-center py-20">
        <div className="container">
          <h2 className="section-title gradient-text">Grow Your Pune Business Today</h2>
          <a href="https://wa.me/919876543210" className="btn btn-whatsapp mt-8">
            Start Now
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
}
