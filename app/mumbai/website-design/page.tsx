"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import Script from "next/script";
import { useEffect } from "react";
import ServiceSchema from "./schema";

export default function MumbaiWebsiteDesign() {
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
        id="website-design-mumbai-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(ServiceSchema),
        }}
      />

      <Header />

      {/* HERO SECTION */}
      <section className="hero-section fade-in">
        <div className="container text-center py-24">
          <h1 className="section-title gradient-text">
            Website & Landing Page Design in Mumbai
          </h1>
          <p className="section-subtitle max-w-2xl mx-auto mt-4">
            Fast, mobile-first websites designed to help Mumbai businesses convert more
            visitors into paying customers.
          </p>

          <div className="flex justify-center gap-4 mt-8">
            <a href="https://wa.me/919876543210" className="btn btn-whatsapp">
              Get a Website
            </a>
            <Link href="/#portfolio" className="btn btn-outline">
              View Work
            </Link>
          </div>
        </div>
      </section>

      {/* WHY MUMBAI BUSINESSES NEED A WEBSITE */}
      <section className="fade-in">
        <div className="container py-20">
          <h2 className="section-title">
            Why Mumbai Businesses Need a Modern Website
          </h2>

          <ul className="list mt-8">
            <li>Creates a strong first impression in a competitive city</li>
            <li>Boosts trust and credibility instantly</li>
            <li>Helps customers discover and contact you easily</li>
            <li>Supports inquiries, bookings & conversions</li>
            <li>Your business stays online 24/7</li>
          </ul>
        </div>
      </section>

      {/* WHAT'S INCLUDED */}
      <section className="fade-in">
        <div className="container py-20">
          <h2 className="section-title">What’s Included</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            <div className="service-card">
              <h3>Mobile-First UI</h3>
              <p>Looks perfect on all screens.</p>
            </div>

            <div className="service-card">
              <h3>Fast Loading</h3>
              <p>Optimized performance for higher conversions.</p>
            </div>

            <div className="service-card">
              <h3>SEO-Ready Structure</h3>
              <p>Proper metadata and semantic HTML setup.</p>
            </div>

            <div className="service-card">
              <h3>Clean, Modern UI</h3>
              <p>Premium layout with strong aesthetics.</p>
            </div>

            <div className="service-card">
              <h3>WhatsApp CTA</h3>
              <p>Instant customer interaction.</p>
            </div>

            <div className="service-card">
              <h3>Up to 5 Pages</h3>
              <p>Landing page or small business website.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="fade-in text-center py-20">
        <h2 className="section-title gradient-text">
          Let’s Build Your Mumbai Website
        </h2>
        <a href="https://wa.me/919876543210" className="btn btn-whatsapp mt-8">
          Start Project
        </a>
      </section>

      <Footer />
    </>
  );
}
