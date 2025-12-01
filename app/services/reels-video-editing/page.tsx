"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useEffect } from "react";

export default function ReelsService() {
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
            Reels & Short Videos That Boost Reach, Saves & Enquiries
          </h1>
          <p className="section-subtitle mt-4 max-w-2xl mx-auto">
            Get high-performing reels crafted from your clips, photos, or stock footage — perfect for cafés, salons, gyms & boutiques.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <a href="https://wa.me/919876543210" className="btn btn-whatsapp">
              <i className="fab fa-whatsapp"></i> Send Your Clips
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
          <p className="section-subtitle mb-12">Reels built to go viral.</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              ["Reels from Your Footage", "Send photos/videos — we edit them into engaging reels."],
              ["Text-Only Reels", "Trendy text sequences made for fast engagement."],
              ["Stock-Based Reels", "We use licensed stock content if you don’t have footage."],
              ["Trendy Templates", "Reels in the latest viral formats."],
              ["Hook + Caption Suggestions", "Optimised hooks for better retention."],
              ["Fast Delivery", "Most reels delivered within 24–48 hours."],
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
          <h2 className="section-title">Reels Pricing</h2>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {[
              ["Starter Reel", "₹499 / reel", "Simple template-based reels"],
              ["Growth Pack", "₹1,999 / 5 reels", "Perfect for weekly posting"],
              ["Business Pack", "₹3,999 / 12 reels", "Best for consistent growth"],
            ].map(([name, price, info], i) => (
              <div className="pricing-card" key={i}>
                <h3>{name}</h3>
                <p className="price">{price}</p>
                <p>{info}</p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <a href="https://wa.me/919876543210" className="btn btn-primary">
              Get Custom Quote
            </a>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="fade-in">
        <div className="container py-20">
          <h2 className="section-title">Why Businesses Love Our Reels</h2>
          <ul className="list mt-8">
            <li>High retention editing style</li>
            <li>Fast delivery (1–2 days)</li>
            <li>Trendy templates & hooks</li>
            <li>Perfect for organic growth</li>
            <li>Budget-friendly for small businesses</li>
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="fade-in text-center py-20">
        <div className="container">
          <h2 className="section-title gradient-text">Ready to Create High-Performing Reels?</h2>
          <a href="https://wa.me/919876543210" className="btn btn-whatsapp mt-8">
            <i className="fab fa-whatsapp"></i> Send Your Footage
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
}
