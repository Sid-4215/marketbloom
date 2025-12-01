"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useEffect } from "react";

export default function WebsiteDesignPage() {
  useEffect(() => {
    const elements = document.querySelectorAll(".fade-in");
    const reveal = () => {
      const trigger = window.innerHeight * 0.85;
      elements.forEach((el) => {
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
            High-Converting Websites & Landing Pages for Small Businesses
          </h1>
          <p className="section-subtitle mt-4 max-w-2xl mx-auto">
            Modern, mobile-first websites designed to drive enquiries, bookings & sales.
            Perfect for cafés, salons, gyms, boutiques and local businesses.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <a href="https://wa.me/919876543210" className="btn btn-whatsapp">
              <i className="fab fa-whatsapp"></i> Request Quote
            </a>
            <Link href="/#portfolio" className="btn btn-outline">
              View Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="services-section fade-in">
        <div className="container py-20">
          <h2 className="section-title">What’s Included</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {[
              ["Mobile-First Design", "Fast, responsive, and optimised for all devices."],
              ["1–5 Page Website", "Clean layout designed for conversions."],
              ["CTA Focused", "WhatsApp, call & booking CTA buttons integrated."],
              ["SEO Friendly", "Meta tags, OG data, schema & clean HTML."],
              ["Fast Loading", "Optimised images, lightweight pages."],
              ["Optional Add-ons", "Menu, booking section, contact forms & more."],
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
          <h2 className="section-title">Website Pricing</h2>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {[
              ["Landing Page", "₹3,499", "Single page with CTA focus"],
              ["Business Website", "₹7,999", "3–5 page website"],
              ["Premium Website", "₹12,499", "Full brand integration + extras"],
            ].map(([name, price, info], i) => (
              <div className="pricing-card" key={i}>
                <h3>{name}</h3>
                <p className="price">{price}</p>
                <p>{info}</p>
              </div>
            ))}
          </div>

          <a href="https://wa.me/919876543210" className="btn btn-primary mt-8">
            Request Website Quote
          </a>
        </div>
      </section>

      {/* WHY US */}
      <section className="fade-in">
        <div className="container py-20">
          <h2 className="section-title">Why Our Websites Perform Better</h2>
          <ul className="list mt-8">
            <li>Clean UI for easy navigation</li>
            <li>Loads fast on all networks</li>
            <li>Built for enquiry generation</li>
            <li>Mobile-first approach</li>
            <li>Perfect for small businesses</li>
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="fade-in text-center py-20">
        <div className="container">
          <h2 className="section-title gradient-text">Ready to Launch Your Website?</h2>
          <a href="https://wa.me/919876543210" className="btn btn-whatsapp mt-8">
            <i className="fab fa-whatsapp"></i> Get a Quote
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
}
