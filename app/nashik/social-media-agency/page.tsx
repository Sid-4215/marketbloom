"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useEffect } from "react";
import Script from "next/script";
import ServiceSchema from "./schema";

<Script
  id="schema-social-agency-nashik"
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(ServiceSchema) }}
/>

export default function NashikSocialMediaAgency() {
  useEffect(() => {
    const f = document.querySelectorAll(".fade-in");
    const reveal = () => {
      const t = window.innerHeight * 0.85;
      f.forEach((el) => {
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
    <Script
      id="schema-social-agency-nashik"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(ServiceSchema) }}
    />
      <Header />

      {/* HERO */}
      <section className="hero-section fade-in">
        <div className="container text-center py-24">
          <h1 className="section-title gradient-text">
            Nashik’s Trusted Social Media Agency for Small Businesses
          </h1>
          <p className="section-subtitle max-w-2xl mx-auto mt-4">
            Premium posts, reels, branding & websites for Nashik cafés, salons, gyms & growing brands.
          </p>

          <div className="flex justify-center gap-4 mt-8">
            <a href="https://wa.me/919876543210" className="btn btn-whatsapp">
              Let's Talk
            </a>
            <Link href="/#portfolio" className="btn btn-outline">
              See Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="fade-in">
        <div className="container py-20">
          <h2 className="section-title">Services in Nashik</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {[
              ["Premium Post Design", "Static & carousel posts with clean branding."],
              ["Reels Editing", "Viral-style reels for reach."],
              ["Branding & Logo", "Full identity creation for your business."],
              ["Website Design", "Fast landing pages that convert visitors."],
              ["Content Ideas", "Ideas tailored to Nashik businesses."],
              ["Monthly Management", "Optional add-on services."],
            ].map(([title, desc], i) => (
              <div className="service-card" key={i}>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY NASHIK LOVES US */}
      <section className="fade-in">
        <div className="container py-20">
          <h2 className="section-title">Why Nashik Business Owners Choose Us</h2>

          <ul className="list mt-8">
            <li>Affordable plans</li>
            <li>Premium-quality designs</li>
            <li>Fast turnaround time</li>
            <li>Simple communication over WhatsApp</li>
            <li>Perfect for small & local shops</li>
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="fade-in text-center py-20">
        <h2 className="section-title gradient-text">Grow Your Nashik Business Today</h2>
        <a href="https://wa.me/919876543210" className="btn btn-whatsapp mt-8">
          Message Us
        </a>
      </section>

      <Footer />
    </>
  );
}
