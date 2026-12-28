
import React from "react";
import logo from "../user/logo.png"
import "./AboutUs.css";

function AboutUs() {
  return (
    <div className="about-page">

      {/* Hero Section */}
      <section className="about-hero">
        <h1>About Electro Store</h1>
        <div className="about-line"></div>
        <p>
          Power Your Digital World
        </p>
      </section>

      {/* Introduction */}
      <section className="about-container">
        <div className="about-content">
          <div className="about-text">
            <h2>Welcome to Electro Store</h2>
            <p>
              Welcome to Electro Store, your trusted destination
              for high-quality electronic products and the latest
              technology. We provide a wide range of laptops,
              keyboards, gaming devices, and computer accessories
              to meet your everyday technology needs.
            </p>
            <p>
              Our goal is to make technology accessible,
              affordable, and convenient for everyone.
              We are committed to providing quality products
              and excellent customer service.
            </p>
          </div>

          <div className="about-image">
            <img
              src={logo}
              alt="Electronics Store"
            />
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="about-values">
        <h2>Our Mission & Vision</h2>
        <div className="about-line"></div>

        <div className="values-grid">
          <div className="value-card">
            <div className="value-icon"><span class="material-symbols-outlined">assignment_globe</span></div>
            <h3>Our Mission</h3>
            <p>
              To provide customers with reliable electronic
              products, affordable prices, and excellent
              shopping experiences.
            </p>
          </div>

          <div className="value-card">
            <div className="value-icon"><span class="material-symbols-outlined">rocket</span></div>
            <h3>Our Vision</h3>
            <p>
              To become a trusted electronics store by bringing
              innovative technology and quality products
              closer to everyone.
            </p>
          </div>

          <div className="value-card">
            <div className="value-icon"><span class="material-symbols-outlined">stat_0</span></div>
            <h3>Our Values</h3>
            <p>
              Quality, honesty, customer satisfaction,
              innovation, and commitment are the values
              that guide our business.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-us">
        <h2>Why Choose Electro Store?</h2>
        <div className="about-line"></div>

        <div className="why-grid">
          <div className="why-item">
            <span>✓</span>
            <h3>Quality Products</h3>
            <p>We offer carefully selected electronic products.</p>
          </div>

          <div className="why-item">
            <span>✓</span>
            <h3>Affordable Prices</h3>
            <p>Great technology at competitive prices.</p>
          </div>

          <div className="why-item">
            <span>✓</span>
            <h3>Customer Support</h3>
            <p>We care about your shopping experience.</p>
          </div>

          <div className="why-item">
            <span>✓</span>
            <h3>Latest Technology</h3>
            <p>Discover modern products for your digital life.</p>
          </div>
        </div>
      </section>

      {/* Contact Banner */}
      <section className="about-banner">
        <h2>Power Your Digital World With Us!</h2>
        <p>
          Discover the right technology for your everyday life.
        </p>
        <a href="/contact" className="about-button">
          Contact Us
        </a>
      </section>

    </div>
  );
}

export default AboutUs;
