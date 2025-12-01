"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useEffect } from "react";
import Script from "next/script";
import ServiceSchema from "./schema";



export default function NashikReelsEditing() {
  useEffect(() => {
    const elements = document.querySelectorAll(".fade-in");
    const reveal = () => {
      const t = window.innerHeight * 0.85;
      elements.forEach((el) => el.getBoundingClientRect().top < t && el.classList.add("visible"));
    };
    window.addEventListener("scroll", reveal);
    window.addEventListener("load", reveal);
    return () =>
      {
        window.removeEventListener("scroll", reveal);
        window.removeEventListener("load", reveal);
      };
  }, []);

  return (
    <>
    <Script
        id="schema-reels-nashik"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ServiceSchema) }}
    />
      <Header />

      {/* HERO */}
      <section className="hero-section text-center fade-in py-24">
        <div className="container">
          <h1 className="section-title gradient-text">
            Reels & Short Video Editing in Nashik
          </h1>
          <p className="section-subtitle max-w-2xl mx-auto mt-4">
            Trendy, eye-catching reels made for Nashik businesses that want more reach, more engagement & more visibility.
          </p>

          <div className="flex justify-center gap-4 mt-8">
            <a className="btn btn-whatsapp" href="https://wa.me/919876543210">
              Chat Now
            </a>
            <Link href="/#portfolio" className="btn btn-outline">
              View Reel Work
            </Link>
          </div>
        </div>
      </section>

      {/* WHY REELS MATTER */}
      <section className="fade-in py-20">
        <div className="container">
          <h2 className="section-title">Why Reels Work in Nashik</h2>
          <ul className="list mt-8">
            <li>Perfect for showcasing products & offers</li>
            <li>Reels get 3–5x more reach than posts</li>
            <li>Best for cafés, gyms, boutiques & lifestyle brands</li>
            <li>Helps you stay trendy & relevant</li>
            <li>Affordable marketing for local businesses</li>
          </ul>
        </div>
      </section>

      {/* WHAT’S INCLUDED */}
      <section className="fade-in py-20">
        <div className="container">
          <h2 className="section-title">What You Get</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            <div className="service-card"><h3>Reels from Photos</h3><p>Smooth transitions & effects.</p></div>
            <div className="service-card"><h3>Reels from Videos</h3><p>High-quality edits from your clips.</p></div>
            <div className="service-card"><h3>Text-Based Reels</h3><p>Perfect for quotes & tips.</p></div>
            <div className="service-card"><h3>Trending Templates</h3><p>Based on latest reel trends.</p></div>
            <div className="service-card"><h3>Music Sync</h3><p>Beat-matched editing.</p></div>
            <div className="service-card"><h3>Stock Footage</h3><p>We add clips if needed.</p></div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="fade-in text-center py-20">
        <h2 className="section-title gradient-text">Boost Your Nashik Business with Reels</h2>
        <a href="https://wa.me/919876543210" className="btn btn-whatsapp mt-8">
          Start Editing
        </a>
      </section>

      <Footer />
    </>
  );
}
