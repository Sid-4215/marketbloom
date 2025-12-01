"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useEffect } from "react";
import Script from "next/script";
import ServiceSchema from "./schema";

export default function MumbaiBrandingIdentity() {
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
      {/* JSON-LD Schema */}
      <Script
        id="branding-mumbai-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(ServiceSchema),
        }}
      />

      <Header />

      {/* HERO */}
      <section className="hero-section fade-in">
        <div className="container text-center py-24">
          <h1 className="section-title gradient-text">Branding & Identity Design in Mumbai</h1>
          <p className="section-subtitle max-w-2xl mx-auto mt-4">
            Create a stylish, memorable identity that helps your Mumbai business build trust & attract premium customers.
          </p>

          <div className="flex justify-center gap-4 mt-8">
            <a href="https://wa.me/919876543210" className="btn btn-whatsapp">Start Branding</a>
            <Link href="/#portfolio" className="btn btn-outline">View Brands</Link>
          </div>
        </div>
      </section>

      {/* WHY BRANDING */}
      <section className="fade-in">
        <div className="container py-20">
          <h2 className="section-title">Why Branding Matters in Mumbai</h2>

          <ul className="list mt-8">
            <li>Mumbai customers choose visually premium brands</li>
            <li>Good branding increases perceived value</li>
            <li>Helps your business stand out among competition</li>
            <li>Keeps your online presence consistent</li>
            <li>Supports long-term identity building</li>
          </ul>
        </div>
      </section>

      {/* FEATURES */}
      <section className="fade-in">
        <div className="container py-20">
          <h2 className="section-title">Branding Package Includes</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            <div className="service-card"><h3>Logo Design</h3><p>Minimal, modern concepts.</p></div>
            <div className="service-card"><h3>Brand Colors</h3><p>Curated palettes for premium feel.</p></div>
            <div className="service-card"><h3>Fonts</h3><p>Fonts that match your personality.</p></div>
            <div className="service-card"><h3>Brand Guide</h3><p>Visual usage rules.</p></div>
            <div className="service-card"><h3>Social Kit</h3><p>Instagram templates & highlight covers.</p></div>
            <div className="service-card"><h3>Business Assets</h3><p>Menu, flyer, packaging (optional).</p></div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="fade-in text-center py-20">
        <h2 className="section-title gradient-text">Build a Brand Mumbai Will Remember</h2>
        <a href="https://wa.me/919876543210" className="btn btn-whatsapp mt-8">Start Project</a>
      </section>

      <Footer />
    </>
  );
}
