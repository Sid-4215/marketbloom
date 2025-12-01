"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useEffect } from "react";
import Script from "next/script";
import ServiceSchema from "./schema";

export default function MumbaiReelsEditing() {
  useEffect(() => {
    const els = document.querySelectorAll(".fade-in");
    const reveal = () => {
      const threshold = window.innerHeight * 0.85;
      els.forEach((el) => {
        if (el.getBoundingClientRect().top < threshold) {
          el.classList.add("visible");
        }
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
        id="reels-mumbai-schema"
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
            Reels & Short Video Editing in Mumbai
          </h1>
          <p className="section-subtitle max-w-2xl mx-auto mt-4">
            High-impact reels that help Mumbai cafés, gyms, salons and boutiques reach
            larger audiences and build a strong identity.
          </p>

          <div className="flex justify-center gap-4 mt-8">
            <a href="https://wa.me/919876543210" className="btn btn-whatsapp">Chat Now</a>
            <Link href="/#portfolio" className="btn btn-outline">View Reels</Link>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="fade-in">
        <div className="container py-20">
          <h2 className="section-title">Why Mumbai Businesses Need Reels</h2>

          <ul className="list mt-8">
            <li>Mumbai audience engages most with fast, catchy content</li>
            <li>Reels deliver significantly higher organic reach than posts</li>
            <li>Perfect for gyms, salons, cafés & lifestyle businesses</li>
            <li>Boosts engagement, visibility & brand recall</li>
            <li>Affordable and effective for small brands</li>
          </ul>
        </div>
      </section>

      {/* WHAT’S INCLUDED */}
      <section className="fade-in">
        <div className="container py-20">
          <h2 className="section-title">What’s Included</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            <div className="service-card"><h3>Reels from Photos</h3><p>Smooth transitions & clean edits.</p></div>
            <div className="service-card"><h3>Reels from Videos</h3><p>Professional editing of raw footage.</p></div>
            <div className="service-card"><h3>Text-Based Reels</h3><p>Perfect for tips, quotes & educational content.</p></div>
            <div className="service-card"><h3>Trending Templates</h3><p>Using formats trending in Mumbai.</p></div>
            <div className="service-card"><h3>Music Sync</h3><p>Beat-matched transitions.</p></div>
            <div className="service-card"><h3>Stock Footage</h3><p>High-quality fillers for enhancement.</p></div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="fade-in text-center py-20">
        <h2 className="section-title gradient-text">Boost Your Mumbai Brand with Reels</h2>
        <a href="https://wa.me/919876543210" className="btn btn-whatsapp mt-8">
          Start Editing
        </a>
      </section>

      <Footer />
    </>
  );
}
