import React from "react";
import "./Footer.css";

import { FaFacebookF, FaInstagram, FaYoutube, FaWhatsapp } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const footerData = {
  contact: [
    {
      icon: "📞",
      text: "+91 99999 99999",
      link: "tel:+919999999999"
    },
    {
      icon: "📧",
      text: "info@symbullion.in",
      link: "mailto:info@symbullion.in"
    },
    {
      icon: "📍",
      text: `1-55/6A/184/MH/101,
Sai Prithvi Enclave,
Kalajyothi Printers Road,
Kondapur, Hyderabad,
Telangana - 500084`,
      link:
        "https://www.google.com/maps/search/?api=1&query=1-55/6A/184/MH/101+Sai+Prithvi+Enclave+Kalajyothi+Printers+Road+Kondapur+Hyderabad+Telangana+500084"
    }
  ],

  infoLinks: [
    { name: "About Us", path: "/about" },
    { name: "How It Works", path: "/how-it-works" },
    { name: "About Gold", path: "/about-gold" },
  { name: "About Silver", path: "/about-silver" },
    { name: "FAQs", path: "/faq" }
  ],

  legalLinks: [
    { name: "Terms & Conditions", path: "/terms" },
    { name: "Privacy Policy", path: "/privacy" },
    { name: "Refund Policy", path: "/refund" },
    { name: "Shipping Policy", path: "/shipping" },
    { name: "KYC / AML Policy", path: "/kyc" }
  ],
  socials: [
    { icon: <FaFacebookF />, name: "Facebook" },
    { icon: <FaInstagram />, name: "Instagram" },
    { icon: <FaXTwitter />, name: "Twitter" },
    { icon: <FaYoutube />, name: "YouTube" },
    { icon: <FaWhatsapp />, name: "WhatsApp" }
  ]
};

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-grid">

          {/* CONTACT */}
          <div className="footer-section">
            <h3>Contact Us</h3>

            <div className="footer-body">
              {footerData.contact.map((item, i) => (
                <a
                  key={i}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-item"
                >
                  <span>{item.icon}</span>

                  {/* 🔥 Handles multi-line address */}
                  <p style={{ whiteSpace: "pre-line" }}>
                    {item.text}
                  </p>
                </a>
              ))}
            </div>
          </div>

          {/* INFORMATION */}
          <div className="footer-section">
            <h3>Information</h3>
            <ul>
              {footerData.infoLinks.map((item, i) => (
                <li key={i}>
                  <a href={item.path}>{item.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* LEGAL */}
          <div className="footer-section">
            <h3>Legal</h3>
            <ul>
              {footerData.legalLinks.map((item, i) => (
                <li key={i}>
                  <a href={item.path}>{item.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* SOCIAL */}
          <div className="footer-section follow-section">
            <h3>Follow Us</h3>
            <div className="footer-body">
            <div className="social-links">
  {footerData.socials.map((s, i) => (
    <div key={i} className="social-link">
      {s.icon}
      <span className="social-name">{s.name}</span>
    </div>
  ))}
</div>
            </div>
          </div>

        </div>

        {/* BOTTOM */}
        <div className="footer-bottom">
          © {new Date().getFullYear()} <strong>SymBullion</strong>. All rights reserved.
        </div>
      </div>
    </footer>
  );
}