"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import Script from "next/script";
import { useEffect } from "react";
import ServiceSchema from "./schema"; // JSON-LD SCHEMA IMPORT

export default function NashikBrandingIdentity() {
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
      {/* JSON-LD Schema */}
      <Script
        id="branding-nashik-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(ServiceSchema),
        }}
      />

      <Header />

      {/* HERO */}
      <section className="hero-section text-center fade-in py-24">
        <div className="container">
          <h1 className="section-title gradient-text">
            Branding & Identity Design in Nashik
          </h1>
          <p className="section-subtitle max-w-2xl mx-auto mt-4">
            Build a memorable brand identity with premium logos, colors, fonts,
            and social media branding to stand out in Nashik.
          </p>

          <div className="flex justify-center gap-4 mt-8">
            <a className="btn btn-whatsapp" href="https://wa.me/919876543210">
              Start Branding
            </a>
            <Link href="/#portfolio" className="btn btn-outline">
              View Branding Work
            </Link>
          </div>
        </div>
      </section>

      {/* WHY BRANDING */}
      <section className="fade-in py-20">
        <div className="container">
          <h2 className="section-title">Why Nashik Businesses Need Branding</h2>

          <ul className="list mt-8">
            <li>Branding helps customers remember you</li>
            <li>A premium look increases trust instantly</li>
            <li>Perfect for new businesses trying to stand out</li>
            <li>Keeps your online & offline visuals consistent</li>
            <li>Strong identity leads to higher conversions</li>
          </ul>
        </div>
      </section>

      {/* PACKAGE FEATURES */}
      <section className="fade-in py-20">
        <div className="container">
          <h2 className="section-title">Branding Package Includes</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            <div className="service-card">
              <h3>Logo Design</h3>
              <p>Minimal & premium logo concepts.</p>
            </div>

            <div className="service-card">
              <h3>Brand Colors</h3>
              <p>Color palettes crafted to match your brand personality.</p>
            </div>

            <div className="service-card">
              <h3>Font Selection</h3>
              <p>Professional font pairing for digital & print use.</p>
            </div>

            <div className="service-card">
              <h3>Brand Guide</h3>
              <p>Rules for consistent branding across platforms.</p>
            </div>

            <div className="service-card">
              <h3>Social Media Kit</h3>
              <p>Templates, covers, highlights & branding elements.</p>
            </div>

            <div className="service-card">
              <h3>Business Assets</h3>
              <p>Menu, flyer, and basic packaging designs (optional).</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="fade-in text-center py-20">
        <h2 className="section-title gradient-text">
          Build a Brand Nashik Will Remember
        </h2>
        <a href="https://wa.me/919876543210" className="btn btn-whatsapp mt-8">
          Get Branding
        </a>
      </section>

      <Footer />
    </>
  );
}
