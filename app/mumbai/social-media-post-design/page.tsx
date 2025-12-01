"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import Script from "next/script";
import { useEffect } from "react";
import ServiceSchema from "./schema";

export default function MumbaiSocialMediaPostDesign() {
  useEffect(() => {
    const els = document.querySelectorAll(".fade-in");
    const reveal = () => {
      const t = window.innerHeight * 0.85;
      els.forEach((el) => {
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
      {/* JSON-LD Schema */}
      <Script
        id="social-post-design-mumbai-schema"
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
            Social Media Post Design Service in Mumbai
          </h1>
          <p className="section-subtitle max-w-2xl mx-auto mt-4">
            Premium static and carousel post designs crafted to help your Mumbai
            business look professional, modern and memorable.
          </p>

          <div className="flex justify-center gap-4 mt-8">
            <a href="https://wa.me/919876543210" className="btn btn-whatsapp">
              Chat on WhatsApp
            </a>
            <Link href="/#portfolio" className="btn btn-outline">
              View Work
            </Link>
          </div>
        </div>
      </section>

      {/* WHY MUMBAI NEEDS PREMIUM POSTS */}
      <section className="fade-in">
        <div className="container py-20">
          <h2 className="section-title">
            Why Mumbai Businesses Need Premium Post Design
          </h2>

          <ul className="list mt-8">
            <li>Mumbai market is highly visual — premium design stands out</li>
            <li>Better visuals → more impressions, saves & followers</li>
            <li>Perfect for cafés, gyms, salons, boutiques & lifestyle brands</li>
            <li>Professional designs help justify higher product pricing</li>
            <li>Consistent branding builds long-term customer trust</li>
          </ul>
        </div>
      </section>

      {/* WHAT'S INCLUDED */}
      <section className="fade-in">
        <div className="container py-20">
          <h2 className="section-title">What’s Included</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            <div className="service-card">
              <h3>Static Posts</h3>
              <p>Modern, branded visuals for your feed.</p>
            </div>

            <div className="service-card">
              <h3>Carousel Posts</h3>
              <p>Multi-slide posts with strong storytelling & design.</p>
            </div>

            <div className="service-card">
              <h3>Caption Assistance</h3>
              <p>Engaging text written for Mumbai audiences.</p>
            </div>

            <div className="service-card">
              <h3>Hashtags</h3>
              <p>Local, niche-focused hashtags for more reach.</p>
            </div>

            <div className="service-card">
              <h3>Feed Layout Planning</h3>
              <p>A premium grid design for your profile.</p>
            </div>

            <div className="service-card">
              <h3>Revisions</h3>
              <p>Two rounds of refinement to match your brand vision.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="fade-in text-center py-20">
        <h2 className="section-title gradient-text">
          Upgrade Your Mumbai Brand Today
        </h2>
        <a href="https://wa.me/919876543210" className="btn btn-whatsapp mt-8">
          Get Started
        </a>
      </section>

      <Footer />
    </>
  );
}
