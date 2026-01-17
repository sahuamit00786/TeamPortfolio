"use client"

import { useEffect, useRef, useState } from "react"

const skillCategories = [
  {
    title: "🧠 Core Programming",
    skills: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"],
  },
  {
    title: "⚛️ Frontend",
    skills: ["React.js", "Next.js", "Tailwind CSS", "Responsive Design"],
  },
  {
    title: "🧩 Backend",
    skills: ["Node.js", "Express.js", "Socket.IO", "REST APIs"],
  },
  {
    title: "🗄️ Databases",
    skills: ["MongoDB", "SQL", "PostgreSQL", "Firebase"],
  },
  {
    title: "🛒 Shopify",
    skills: ["Liquid", "Theme Customization", "Shopify APIs", "App Development"],
  },
  {
    title: "📱 WordPress",
    skills: ["Theme Development", "Plugin Creation", "PHP", "Custom Post Types"],
  },
  {
    title: "🤖 Automation & Tools",
    skills: ["n8n", "Web Scraping", "Chrome Automation", "Workflow Automation"],
  },
  {
    title: "🔗 Advanced Features",
    skills: ["Payment Gateway Integration", "JWT Auth", "GraphQL", "WebSocket"],
  },
]

export default function Skills() {
  const [visibleSkills, setVisibleSkills] = useState<boolean[]>([])
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          skillCategories.forEach((_, index) => {
            setTimeout(() => {
              setVisibleSkills((prev) => {
                const newState = [...prev]
                newState[index] = true
                return newState
              })
            }, index * 100)
          })
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" ref={sectionRef} className="py-24 px-4 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Our Expertise</h2>
          <p className="text-neutral-400 text-lg">A comprehensive toolkit of modern technologies and frameworks</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, idx) => (
            <div
              key={idx}
              className={`group relative transition-all duration-500 transform ${
                visibleSkills[idx] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600/30 to-cyan-600/30 rounded-lg opacity-0 group-hover:opacity-100 transition duration-300 blur" />
              <div className="relative bg-neutral-900/50 backdrop-blur border border-neutral-800 p-6 rounded-lg hover:border-purple-500/50 transition-all duration-300">
                <h3 className="font-bold text-lg mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                  {category.title}
                </h3>
                <ul className="space-y-2">
                  {category.skills.map((skill, i) => (
                    <li
                      key={i}
                      className="text-neutral-400 text-sm flex items-center gap-2 hover:text-white transition-colors duration-300"
                    >
                      <span className="w-1 h-1 bg-purple-500 rounded-full" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
