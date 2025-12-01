"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useEffect } from "react";
import Script from "next/script";
import ServiceSchema from "./schema";




export default function NashikWebsiteDesign() {
  useEffect(() => {
    const els = document.querySelectorAll(".fade-in");
    const show = () => {
      const t = window.innerHeight * 0.85;
      els.forEach((el) => el.getBoundingClientRect().top < t && el.classList.add("visible"));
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
    <Script
        id="schema-website-nashik"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ServiceSchema) }}
    />
    <Header />

      {/* HERO */}
      <section className="hero-section text-center fade-in py-24">
        <div className="container">
          <h1 className="section-title gradient-text">
            Website & Landing Page Design in Nashik
          </h1>
          <p className="section-subtitle max-w-2xl mx-auto mt-4">
            High-converting, mobile-first websites designed for Nashik's cafés,
            salons, gyms, boutique stores & local businesses.
          </p>

          <div className="flex justify-center gap-4 mt-8">
            <a className="btn btn-whatsapp" href="https://wa.me/919876543210">
              Get Website
            </a>
            <Link href="/#portfolio" className="btn btn-outline">
              View Websites
            </Link>
          </div>
        </div>
      </section>

      {/* WHY WEBSITE */}
      <section className="fade-in py-20">
        <div className="container">
          <h2 className="section-title">Why Nashik Businesses Need a Website</h2>

          <ul className="list mt-8">
            <li>Customers check online presence before visiting</li>
            <li>Websites increase trust & brand value</li>
            <li>Perfect for capturing leads & inquiries</li>
            <li>Essential for salons, cafés, gyms & boutiques</li>
            <li>24/7 business presence</li>
          </ul>
        </div>
      </section>

      {/* FEATURES */}
      <section className="fade-in py-20">
        <div className="container">
          <h2 className="section-title">What’s Included</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            <div className="service-card"><h3>Mobile-First Design</h3><p>Optimized for all devices.</p></div>
            <div className="service-card"><h3>Fast Loading</h3><p>Improved performance scores.</p></div>
            <div className="service-card"><h3>SEO Ready</h3><p>Built with search optimization in mind.</p></div>
            <div className="service-card"><h3>Clean UI</h3><p>Minimal & modern layouts.</p></div>
            <div className="service-card"><h3>WhatsApp CTA</h3><p>Instant customer communication.</p></div>
            <div className="service-card"><h3>Up to 5 Pages</h3><p>Landing or small websites.</p></div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="fade-in text-center py-20">
        <h2 className="section-title gradient-text">
          Build a Professional Website for Your Nashik Business
        </h2>
        <a href="https://wa.me/919876543210" className="btn btn-whatsapp mt-8">
          Start Now
        </a>
      </section>

      <Footer />
    </>
  );
}
