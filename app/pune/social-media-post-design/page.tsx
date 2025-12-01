"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import Script from "next/script"; 
import { useEffect } from "react";
import ServiceSchema from "./schema";

export default function PuneSocialMediaPostDesign() {
  useEffect(() => {
    const els = document.querySelectorAll(".fade-in");
    const show = () => {
      const threshold = window.innerHeight * 0.85;
      els.forEach((el) => {
        if (el.getBoundingClientRect().top < threshold) {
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
      {/* Schema.org JSON-LD */}
      <Script
        id="social-media-post-design-pune-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ServiceSchema) }}
      />

      <Header />

      {/* HERO */}
      <section className="hero-section fade-in">
        <div className="container text-center py-24">
          <h1 className="section-title gradient-text">
            Social Media Post Design Service in Pune
          </h1>
          <p className="section-subtitle max-w-2xl mx-auto mt-4">
            Stunning, branded posts and carousel designs that make your Pune business
            look premium and attract better customers.
          </p>

          <div className="flex justify-center gap-4 mt-8">
            <a href="https://wa.me/919876543210" className="btn btn-whatsapp">
              Chat on WhatsApp
            </a>
            <Link href="/#portfolio" className="btn btn-outline">
              View Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="fade-in">
        <div className="container py-20">
          <h2 className="section-title">Why Pune Businesses Need Premium Post Design</h2>

          <ul className="list mt-8">
            <li>Pune customers trust clean & modern branding</li>
            <li>Better posts = higher engagement = more local customers</li>
            <li>Perfect for cafés, gyms, boutiques, salons & startups</li>
            <li>Looks established even if your business is new</li>
            <li>Helps you stand out among competitors</li>
          </ul>
        </div>
      </section>

      {/* WHAT'S INCLUDED */}
      <section className="fade-in">
        <div className="container py-20">
          <h2 className="section-title">What’s Included</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            <div className="service-card">
              <h3>Static Posts</h3>
              <p>Clean, modern designs tailored to your brand.</p>
            </div>

            <div className="service-card">
              <h3>Carousel Posts</h3>
              <p>Engaging multi-slide posts that increase saves and shares.</p>
            </div>

            <div className="service-card">
              <h3>Caption Assistance</h3>
              <p>Keyword-rich caption suggestions that improve reach.</p>
            </div>

            <div className="service-card">
              <h3>Hashtags</h3>
              <p>Pune-focused hashtags for maximum visibility.</p>
            </div>

            <div className="service-card">
              <h3>Feed Planning</h3>
              <p>A cohesive grid that looks premium.</p>
            </div>

            <div className="service-card">
              <h3>Two Revisions</h3>
              <p>Refinements to match your exact vision.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="fade-in text-center py-20">
        <h2 className="section-title gradient-text">
          Start Designing Your Posts Today
        </h2>

        <a href="https://wa.me/919876543210" className="btn btn-whatsapp mt-8">
          Message Us
        </a>
      </section>

      <Footer />
    </>
  );
}
