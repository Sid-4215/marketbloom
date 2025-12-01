"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import Script from "next/script";
import { useEffect } from "react";
import ServiceSchema from "./schema";

export default function PuneWebsiteDesign() {
  useEffect(() => {
    const els = document.querySelectorAll(".fade-in");
    const show = () => {
      const t = window.innerHeight * 0.85;
      els.forEach((el) => {
        if (el.getBoundingClientRect().top < t) {
          el.classList.add("visible");
        }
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
      {/* Inject schema.org JSON-LD */}
      <Script
        id="website-design-pune-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ServiceSchema) }}
      />

      <Header />

      {/* HERO */}
      <section className="hero-section fade-in">
        <div className="container text-center py-24">
          <h1 className="section-title gradient-text">
            Website & Landing Page Design in Pune
          </h1>
          <p className="section-subtitle max-w-2xl mx-auto mt-4">
            Modern, fast-loading websites for Pune businesses — designed to convert
            visitors into customers.
          </p>

          <div className="flex justify-center gap-4 mt-8">
            <a href="https://wa.me/919876543210" className="btn btn-whatsapp">
              Get a Website
            </a>
            <Link href="/#portfolio" className="btn btn-outline">
              View Websites
            </Link>
          </div>
        </div>
      </section>

      {/* WHY WEBSITE */}
      <section className="fade-in">
        <div className="container py-20">
          <h2 className="section-title">Why Pune Businesses Need a Modern Website</h2>

          <ul className="list mt-8">
            <li>Customers expect a professional online presence</li>
            <li>Websites help you appear trustworthy and established</li>
            <li>More conversions with proper CTAs</li>
            <li>Perfect for salons, gyms, cafés & boutiques</li>
            <li>Your digital store that works 24/7</li>
          </ul>
        </div>
      </section>

      {/* FEATURES */}
      <section className="fade-in">
        <div className="container py-20">
          <h2 className="section-title">What’s Included</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            <div className="service-card">
              <h3>Responsive Design</h3>
              <p>Looks perfect on all devices.</p>
            </div>
            <div className="service-card">
              <h3>Modern UI</h3>
              <p>Clean, premium and high-converting layout.</p>
            </div>
            <div className="service-card">
              <h3>Fast Performance</h3>
              <p>Optimized for speed and Core Web Vitals.</p>
            </div>
            <div className="service-card">
              <h3>SEO Ready</h3>
              <p>Proper meta tags, structure & crawling optimization.</p>
            </div>
            <div className="service-card">
              <h3>WhatsApp CTA</h3>
              <p>Instant customer messaging.</p>
            </div>
            <div className="service-card">
              <h3>1–5 Pages</h3>
              <p>Landing pages & small business websites.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="fade-in text-center py-20">
        <h2 className="section-title gradient-text">Build Your Website Today</h2>
        <a href="https://wa.me/919876543210" className="btn btn-whatsapp mt-8">
          Start Project
        </a>
      </section>

      <Footer />
    </>
  );
}
