"use client"

import { useEffect, useState } from "react"

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center px-4 pt-20 bg-black relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-blob" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-blob animation-delay-2000" />
      <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-blob animation-delay-4000" />

      <div
        className={`max-w-4xl mx-auto text-center z-10 transition-all duration-1000 transform ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="mb-6">
          <span className="inline-block px-4 py-2 bg-neutral-900 border border-neutral-800 rounded-full text-xs font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mb-4">
            🚀 AWARD-WINNING DEVELOPMENT TEAM
          </span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          <span className="text-white">We Build</span>
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400">
            Digital Experiences
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-neutral-400 mb-8 max-w-2xl mx-auto leading-relaxed">
          Expert developers specializing in MERN stack, full-stack applications, WordPress, Shopify, and automation
          solutions. We transform your vision into reality.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a href="mailto:sahuamit00786@gmail.com" className="px-8 py-3 bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105" role="button" aria-label="Start a Project">
            Start a Project
          </a>
          <a href="#projects" className="px-8 py-3 border border-neutral-700 text-white font-semibold rounded-lg hover:border-purple-500 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300" role="button" aria-label="View Our Work">
            View Our Work
          </a>
        </div>

        <div className="flex justify-center gap-8 text-neutral-400 text-sm">
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold text-white">40+</span>
            <span>Projects Delivered</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold text-white">3+</span>
            <span>Expert Developers</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold text-white">100%</span>
            <span>Client Satisfaction</span>
          </div>
        </div>
      </div>
    </section>
  )
}
