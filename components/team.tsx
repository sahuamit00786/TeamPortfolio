"use client"

import { useEffect, useRef, useState } from "react"

const team = [
  {
    name: "Amit Sahu",
    role: "Full stack Web developer & Automation Enthusiast",
    bio: "Specializes in full-stack development, automation, and scalable architectures across cloud platforms.",
    skills: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "Express",
      "NestJS",
      "MongoDB",
      "PostgreSQL",
      "MySQL",
      "GraphQL",
      "REST APIs",
      "Docker",
      "Kubernetes",
      "n8n",
      "Zapier",
      "Redis",
      "Vercel",
      "CI/CD (GitHub Actions)",
      "Tailwind CSS",
      "HTML",
      "CSS",
      "Performance Optimization",
      "System Design",
    ],
    color: "from-purple-500 to-pink-500",
  },
  {
    name: "Nikhi Sharma",
    role: "Shopify, WordPress Specialist and Hosting Expert",
    bio: "Expert in Shopify and WordPress ecosystems, theme development, and headless eCommerce.",
    skills: [
      "Shopify",
      "Shopify CLI",
      "Liquid",
      "Shopify Plus",
      "HosterDash",
            "Storefront API (GraphQL)",
      "Headless Commerce",
      "WordPress",
      "PHP",
      "WooCommerce",
      "ACF",
      "Theme Development",
      "SEO",
      "Performance Optimization",
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "REST/GraphQL APIs",
    ],
    color: "from-cyan-500 to-blue-500",
  },
  {
    name: "Shiva Pal",
    role: "Frontend and system Architect",
    bio: "Focused on frontend architecture, performance engineering, and large-scale system design.",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "CSS-in-JS",
      "Vite",
      "Webpack",
      "Performance Optimization",
      "Accessibility (a11y)",
      "SSR/SSG/ISR",
      "Edge Functions",
      "Testing (Jest/Cypress/Playwright)",
      "System Design",
      "Microservices",
      "Docker",
      "Kubernetes",
      "CI/CD",
      "GraphQL",
      "API Design",
      "Scalability",
    ],
    color: "from-orange-500 to-red-500",
  },
]

export default function Team() {
  const [visibleCards, setVisibleCards] = useState<boolean[]>([false, false, false])
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          team.forEach((_, index) => {
            setTimeout(() => {
              setVisibleCards((prev) => {
                const newState = [...prev]
                newState[index] = true
                return newState
              })
            }, index * 200)
          })
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="team" ref={sectionRef} className="py-24 px-4 bg-gradient-to-b from-black via-neutral-950 to-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Meet Our Team</h2>
          <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
            Three passionate developers united by the mission to create exceptional digital solutions
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div
              key={index}
              className={`group relative transition-all duration-500 transform ${
                visibleCards[index] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-neutral-800 to-neutral-700 rounded-xl opacity-0 group-hover:opacity-100 transition duration-300 blur" />
              <div className="relative bg-neutral-900/50 backdrop-blur border border-neutral-800 p-8 rounded-xl hover:border-neutral-700 transition-all duration-300 text-center">
                {/* Avatar */}
                <div
                  className={`w-20 h-20 bg-gradient-to-br ${member.color} rounded-full mb-6 mx-auto flex items-center justify-center text-white font-bold text-2xl`}
                >
                  {member.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>

                <h3 className="text-xl font-bold mb-2 text-center">{member.name}</h3>
                <p className="text-purple-400 text-sm font-semibold mb-4">{member.role}</p>
                <p className="text-neutral-400 text-sm mb-6 leading-relaxed">{member.bio}</p>

                <div className="flex flex-wrap gap-2 justify-center">
                  {member.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs font-medium bg-neutral-800/50 border border-neutral-700 rounded-full text-neutral-300 hover:border-purple-500 transition-colors duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
