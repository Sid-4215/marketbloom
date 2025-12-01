"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useEffect } from "react";

export default function BrandingIdentity() {
  useEffect(() => {
    const els = document.querySelectorAll(".fade-in");
    const reveal = () => {
      const trigger = window.innerHeight * 0.85;
      els.forEach((el) => {
        if (el.getBoundingClientRect().top < trigger) el.classList.add("visible");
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
      <Header />

      {/* HERO */}
      <section className="hero-section fade-in">
        <div className="container text-center py-24">
          <h1 className="section-title gradient-text">
            Build a Strong, Premium & Recognisable Brand Identity
          </h1>
          <p className="section-subtitle mt-4 max-w-2xl mx-auto">
            We design your logo, brand style, colors, typography & social media kit — giving your business a consistent premium identity.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <a href="https://wa.me/919876543210" className="btn btn-whatsapp">
              <i className="fab fa-whatsapp"></i> Start Branding
            </a>
            <Link href="/#contact" className="btn btn-outline">
              Contact Form
            </Link>
          </div>
        </div>
      </section>

      {/* INCLUDED */}
      <section className="services-section fade-in">
        <div className="container py-20">
          <h2 className="section-title">What’s Included</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {[
              ["Logo & Brandmark", "Multiple options + refinements until you love it."],
              ["Color Palette", "Premium color combinations suitable for your brand vibe."],
              ["Typography Selection", "Clean font pairing for professional visual identity."],
              ["Brand Style Guide", "Usage rules, spacing, do's & don'ts."],
              ["Social Media Kit", "Templates for posts, stories, highlights & more."],
              ["Business Collateral", "Menu, brochure, flyer or packaging (optional add-on)."],
            ].map(([title, desc], i) => (
              <div className="service-card" key={i}>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="pricing-section fade-in">
        <div className="container py-20 text-center">
          <h2 className="section-title">Branding Packages</h2>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {[
              ["Basic Identity", "₹3,999", "Logo + color palette"],
              ["Complete Brand Kit", "₹7,999", "Logo + colors + fonts + style guide"],
              ["Premium Identity Suite", "₹12,499", "Everything + social kit + collateral"],
            ].map(([name, price, info], i) => (
              <div className="pricing-card" key={i}>
                <h3>{name}</h3>
                <p className="price">{price}</p>
                <p>{info}</p>
              </div>
            ))}
          </div>

          <a href="https://wa.me/919876543210" className="btn btn-primary mt-8">
            Get Branding Quote
          </a>
        </div>
      </section>

      {/* WHY US */}
      <section className="fade-in">
        <div className="container py-20">
          <h2 className="section-title">Why Our Branding Works</h2>
          <ul className="list mt-8">
            <li>We understand small business needs</li>
            <li>Simple & modern design philosophy</li>
            <li>Easy-to-use brand assets</li>
            <li>Clear & consistent visual system</li>
            <li>Affordable pricing for growing brands</li>
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="fade-in text-center py-20">
        <div className="container">
          <h2 className="section-title gradient-text">Ready to Build Your Brand?</h2>
          <a href="https://wa.me/919876543210" className="btn btn-whatsapp mt-8">
            <i className="fab fa-whatsapp"></i> Start Branding
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
}
