"use client"

import { useEffect, useState } from "react"

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const handleEmailClick = () => {
    window.location.href = "mailto:sahuamit00786@gmail.com"
  }

  const handlePhoneClick = () => {
    window.location.href = "tel:+916386923401"
  }

  return (
    <footer
      id="footer"
      className={`bg-black border-t border-neutral-800 relative overflow-hidden transition-all duration-1000 transform ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      {/* Animated background */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-24">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-lg flex items-center justify-center font-bold text-white text-sm">
                AS
              </div>
              <span className="text-lg font-bold">DevTeam</span>
            </div>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Transforming ideas into exceptional digital solutions with cutting-edge technology and creative
              excellence.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-white mb-4">Services</h3>
            <ul className="space-y-2">
              {["MERN Stack", "Full Stack", "WordPress", "Shopify", "Automation"].map((service) => (
                <li key={service}>
                  <a href="#" className="text-neutral-400 hover:text-purple-400 transition-colors text-sm">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-white mb-4">Navigation</h3>
            <ul className="space-y-2">
              {["Team", "Skills", "Projects", "Contact"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-neutral-400 hover:text-purple-400 transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-white mb-4">Get in Touch</h3>
            <div className="space-y-3">
              <button
                onClick={handleEmailClick}
                className="block w-full text-left text-neutral-400 hover:text-purple-400 transition-colors text-sm group"
              >
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full group-hover:scale-150 transition-transform" />
                  sahuamit00786@gmail.com
                </span>
              </button>
              <button
                onClick={handlePhoneClick}
                className="block w-full text-left text-neutral-400 hover:text-cyan-400 transition-colors text-sm group"
              >
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full group-hover:scale-150 transition-transform" />
                  +91 6386923401
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-neutral-800 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-neutral-500 text-xs">
              © 2026 DevTeam. All rights reserved. | Crafting digital excellence.
            </p>
            <div className="flex gap-4">
              {[
                { label: "GitHub", href: "#" },
                { label: "LinkedIn", href: "#" },
                { label: "Twitter", href: "#" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="text-neutral-400 hover:text-white transition-colors text-xs font-medium"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
