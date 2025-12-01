"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useEffect } from "react";
import Script from "next/script";
import ServiceSchema from "./schema"; // ← SCHEMA IMPORT

export default function PuneBrandingIdentity() {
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
      {/* JSON-LD SCHEMA INJECTION */}
      <Script
        id="branding-identity-pune-schema"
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
            Branding & Identity Design in Pune
          </h1>
          <p className="section-subtitle max-w-2xl mx-auto mt-4">
            Build a strong, memorable and modern identity for your café, salon,
            gym, boutique, spa or startup in Pune.
          </p>

          <div className="flex justify-center gap-4 mt-8">
            <a href="https://wa.me/919876543210" className="btn btn-whatsapp">
              Start Branding
            </a>
            <Link href="/#portfolio" className="btn btn-outline">
              See Brand Work
            </Link>
          </div>
        </div>
      </section>

      {/* WHY BRANDING MATTERS */}
      <section className="fade-in">
        <div className="container py-20">
          <h2 className="section-title">
            Why Pune Businesses Need Strong Branding
          </h2>

          <ul className="list mt-8">
            <li>Instantly makes your business look premium & trustworthy</li>
            <li>Helps you charge higher prices confidently</li>
            <li>Customers remember your brand easily</li>
            <li>Creates visual consistency across all platforms</li>
            <li>Essential for new businesses & rebranding projects</li>
          </ul>
        </div>
      </section>

      {/* WHAT’S INCLUDED */}
      <section className="fade-in">
        <div className="container py-20">
          <h2 className="section-title">Branding Package Includes</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            <div className="service-card">
              <h3>Logo Design</h3>
              <p>Premium modern or minimal logo concepts.</p>
            </div>

            <div className="service-card">
              <h3>Brand Colors</h3>
              <p>Color palette that suits your business personality.</p>
            </div>

            <div className="service-card">
              <h3>Typography</h3>
              <p>Professional fonts for digital and print usage.</p>
            </div>

            <div className="service-card">
              <h3>Brand Guide</h3>
              <p>1–2 page identity guidelines for consistent branding.</p>
            </div>

            <div className="service-card">
              <h3>Social Media Kit</h3>
              <p>Templates, highlight covers & essential brand assets.</p>
            </div>

            <div className="service-card">
              <h3>Packaging Design</h3>
              <p>Optional — menus, flyers, product labels & basic packaging.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="fade-in text-center py-20">
        <h2 className="section-title gradient-text">
          Build a Brand Pune Will Remember
        </h2>

        <a href="https://wa.me/919876543210" className="btn btn-whatsapp mt-8">
          Get Branding Now
        </a>
      </section>

      <Footer />
    </>
  );
}
