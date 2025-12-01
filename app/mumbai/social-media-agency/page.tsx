"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import Script from "next/script";
import { useEffect } from "react";
import ServiceSchema from "./schema";

export default function MumbaiSocialMediaAgency() {
  useEffect(() => {
    const els = document.querySelectorAll(".fade-in");
    const show = () => {
      const t = window.innerHeight * 0.85;
      els.forEach((el) => {
        if (el.getBoundingClientRect().top < t) el.classList.add("visible");
      });
    };
    window.addEventListener("scroll", show);
    window.addEventListener("load", show);
    return () => {
      window.removeEventListener("scroll", show);
      window.removeEventListener("load", show);
    };
  }, []);

  return (
    <>
      {/* JSON-LD Schema */}
      <Script
        id="social-agency-mumbai-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(ServiceSchema),
        }}
      />

      <Header />

      {/* HERO */}
      <section className="hero-section fade-in">
        <div className="container text-center py-24">
          <h1 className="section-title gradient-text">
            Mumbai’s Premium Social Media Agency
          </h1>
          <p className="section-subtitle max-w-2xl mx-auto mt-4">
            High-quality content, reels, branding & websites built for Mumbai’s
            competitive business environment.
          </p>

          <div className="flex justify-center gap-4 mt-8">
            <a href="https://wa.me/919876543210" className="btn btn-whatsapp">
              Let's Talk
            </a>
            <Link href="/#portfolio" className="btn btn-outline">
              View Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="fade-in">
        <div className="container py-20">
          <h2 className="section-title">What We Do for Mumbai Businesses</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {[
              ["Premium Post Design", "Modern & branded designs to stand out in Mumbai."],
              ["Viral Reel Editing", "Fast-paced, trendy formats for maximum engagement."],
              ["Brand Identity", "Logo, aesthetic system & visual consistency."],
              ["Website Design", "Mobile-first landing pages that convert visitors."],
              ["Monthly Strategy", "Optional monthly content planning & posting."],
              ["Niche-Based Ideas", "Ideas crafted around Mumbai’s trends & audience behavior."],
            ].map(([title, desc], i) => (
              <div className="service-card" key={i}>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="fade-in">
        <div className="container py-20">
          <h2 className="section-title">Why Mumbai Businesses Choose Us</h2>

          <ul className="list mt-8">
            <li>Premium content quality</li>
            <li>Fast delivery & reliable communication</li>
            <li>Affordable for small to medium brands</li>
            <li>Branding-first design approach</li>
            <li>WhatsApp-first communication</li>
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="fade-in text-center py-20">
        <h2 className="section-title gradient-text">
          Want to Grow Your Mumbai Brand?
        </h2>
        <a href="https://wa.me/919876543210" className="btn btn-whatsapp mt-8">
          Start Today
        </a>
      </section>

      <Footer />
    </>
  );
}
