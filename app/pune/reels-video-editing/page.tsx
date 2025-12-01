"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useEffect } from "react";
import Script from "next/script";
import ServiceSchema from "./schema"; // SCHEMA IMPORT

export default function PuneReelsEditing() {
  useEffect(() => {
    const items = document.querySelectorAll(".fade-in");
    const reveal = () => {
      const trigger = window.innerHeight * 0.85;
      items.forEach((el) => {
        if (el.getBoundingClientRect().top < trigger) {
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
      {/* JSON-LD SCHEMA */}
      <Script
        id="reels-editing-pune-schema"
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
            Reels & Short Video Editing in Pune
          </h1>
          <p className="section-subtitle max-w-2xl mx-auto mt-4">
            Viral-style, trendy reels crafted for Pune businesses using your
            photos, videos or premium stock clips. Designed to increase reach,
            engagement & followers.
          </p>

          <div className="flex justify-center gap-4 mt-8">
            <a href="https://wa.me/919876543210" className="btn btn-whatsapp">
              Chat Now
            </a>
            <Link href="/#portfolio" className="btn btn-outline">
              View Reels
            </Link>
          </div>
        </div>
      </section>

      {/* WHY REELS MATTER */}
      <section className="fade-in">
        <div className="container py-20">
          <h2 className="section-title">Why Reels Are Essential in Pune</h2>
          <ul className="list mt-8">
            <li>Pune audience responds strongly to short, fast-paced videos</li>
            <li>Perfect for cafés, gyms, salons, boutiques & creators</li>
            <li>Reels outperform static posts in organic reach</li>
            <li>Makes your brand feel modern & high-energy</li>
            <li>Helps convert viewers into customers faster</li>
          </ul>
        </div>
      </section>

      {/* WHAT'S INCLUDED */}
      <section className="fade-in">
        <div className="container py-20">
          <h2 className="section-title">What You Get</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            <div className="service-card">
              <h3>Reels from Photos</h3>
              <p>Smooth transitions, zooms & clean edits.</p>
            </div>

            <div className="service-card">
              <h3>Reels from Raw Videos</h3>
              <p>Fully edited clips with color correction & storytelling.</p>
            </div>

            <div className="service-card">
              <h3>Text-Only Reels</h3>
              <p>Trending layouts with animated text & captions.</p>
            </div>

            <div className="service-card">
              <h3>Stock Footage Reels</h3>
              <p>Great for businesses without footage — we source clips.</p>
            </div>

            <div className="service-card">
              <h3>Trending Templates</h3>
              <p>Reels inspired by viral Instagram formats.</p>
            </div>

            <div className="service-card">
              <h3>Beat Sync Editing</h3>
              <p>Music-timed edits for maximum impact & retention.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="fade-in text-center py-20">
        <h2 className="section-title gradient-text">
          Ready for Reels That Perform?
        </h2>

        <a
          href="https://wa.me/919876543210"
          className="btn btn-whatsapp mt-8"
        >
          Message Us
        </a>
      </section>

      <Footer />
    </>
  );
}
