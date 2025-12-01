"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useEffect } from "react";

export default function SocialMediaPostDesign() {
  // Fade-in animation
  useEffect(() => {
    const fadeEls = document.querySelectorAll(".fade-in");
    const handleFade = () => {
      const trigger = window.innerHeight * 0.85;
      fadeEls.forEach((el) => {
        if (el.getBoundingClientRect().top < trigger) {
          el.classList.add("visible");
        }
      });
    };

    window.addEventListener("scroll", handleFade);
    window.addEventListener("load", handleFade);

    return () => {
      window.removeEventListener("scroll", handleFade);
      window.removeEventListener("load", handleFade);
    };
  }, []);

  return (
    <>
      <Header />

      <div className="bg-orbits"></div>
      <div className="glow"></div>
      <div className="glow-bottom"></div>

      {/* HERO */}
      <section className="hero-section fade-in">
        <div className="container text-center py-24">
          <h1 className="section-title gradient-text">
            Scroll-Stopping Social Media Posts That Make Your Business Look Premium
          </h1>
          <p className="section-subtitle mt-4 max-w-2xl mx-auto">
            Perfect for cafés, salons, gyms, boutiques & small businesses wanting a premium feed.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <a href="https://wa.me/919876543210" className="btn btn-whatsapp">
              <i className="fab fa-whatsapp"></i> Chat on WhatsApp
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
          <p className="section-subtitle mb-12">Everything you need for a premium feed.</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              ["Static Post Design", "Clean, modern posts matching your brand."],
              ["Carousel Posts", "Educational & engaging designs that boost saves."],
              ["Caption + Hashtag Suggestions", "Optimised for reach & engagement."],
              ["Brand Consistency", "Fonts, colors & layout fully aligned."],
              ["Feed Planning", "Organised feed layout for premium look."],
              ["Revisions Included", "Two refinement rounds included."],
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
          <h2 className="section-title">Simple, Transparent Pricing</h2>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {[
              ["Starter", "₹1,999 / month", "4 premium posts"],
              ["Growth", "₹3,999 / month", "8 premium posts"],
              ["Brand Pack", "₹7,499 / month", "16 posts + captions"],
            ].map(([name, price, info], i) => (
              <div className={`pricing-card ${i === 1 ? "popular" : ""}`} key={i}>
                <h3>{name}</h3>
                <p className="price">{price}</p>
                <p>{info}</p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <a href="https://wa.me/919876543210" className="btn btn-primary">
              Get Custom Plan
            </a>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="fade-in">
        <div className="container py-20">
          <h2 className="section-title">Why Choose MarketBloom?</h2>

          <ul className="list mt-8">
            <li>Specialised in small businesses</li>
            <li>Premium design at budget-friendly pricing</li>
            <li>Fast delivery (2–4 days)</li>
            <li>Custom niche-based concepts</li>
            <li>You focus on business — we handle content</li>
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="fade-in">
        <div className="container py-20 text-center">
          <h2 className="section-title gradient-text">Ready to Upgrade Your Social Media?</h2>

          <div className="mt-8 flex justify-center gap-4">
            <a href="https://wa.me/919876543210" className="btn btn-whatsapp">
              <i className="fab fa-whatsapp"></i> Message Us
            </a>
            <Link href="/#portfolio" className="btn btn-outline">
              View Portfolio
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
