"use client"

import { useEffect, useRef, useState } from "react"

const projects = [
  { title: "Mariners Warehouse", url: "https://marinerswarehouse.com/" },
  { title: "Orange Lab Media", url: "https://www.orangelabmedia.com/" },
  { title: "Syntheia AI", url: "https://www.syntheia.ai/" },
  { title: "Discover Brilliant Solutions", url: "https://discoverbrilliantsolutions.com/" },
  { title: "MediaQuery", url: "https://mediaquery.ca/" },
  { title: "You Go Rentals", url: "https://you-gorentals.com/" },
  { title: "Orca Info", url: "http://orcainfo-com.com/" },
  { title: "Print Pandas", url: "https://www.printpandas.com/" },
  { title: "Reliable Product", url: "https://www.reliableproduct.com/" },
  { title: "Applewood", url: "https://applewood.co.in/" },
  { title: "Trehia Organics", url: "https://trehiorganics.com/" },
  { title: "Anahita Chikankari", url: "https://anahitachikankari.com/" },
  { title: "Shreeja Product", url: "https://shreejaproduct.com/" },
  { title: "Joshi Suvarn Parampara", url: "https://joshisuvarnparampara.com/" },
  { title: "ICAI Lucknow", url: "https://lucknow.icai.org/" },
  { title: "SMA CA", url: "https://sma-ca.com/" },
  { title: "Attari Furniture", url: "https://attarifurniture.in/" },
  { title: "Hamilton Temple", url: "https://hamiltontemple.com/" },
  { title: "GPAA", url: "https://gpaa.in/" },
  { title: "Mariner Watersports", url: "https://marinerwatersports.com/" },
  { title: "Cyclebon", url: "https://cyclebon.com/" },
  { title: "Test Maxx", url: "https://testmaxx.topratedlistings.com/" },
  { title: "Dakota Steel & Trim", url: "https://www.dakotasteelandtrim.com/" },
  { title: "Stake Minds", url: "https://stakeminds.com/" },
  { title: "MD Metals Diamonds", url: "https://mdmetalsdiamonds.com/" },
  { title: "Mimansha Herbals", url: "https://mimanshaherbals.com/" },
  { title: "Am General", url: "https://www.amgeneral.com/" },
  { title: "Populus Group", url: "https://www.populusgroup.com/" },
  { title: "State Street", url: "https://www.statestreet.com/" },
  { title: "Mentor Swag", url: "https://mentorswag.singleservemerch.com/" },
  { title: "Disability In", url: "https://disabilityin.org/" },
  { title: "Navoba", url: "https://www.navoba.org/" },
  { title: "Donnas Caribbean", url: "https://www.donnascaribbean.com/" },
  { title: "Husch Blackwell", url: "https://www.huschblackwell.com/" },
  { title: "American Brothers FL", url: "https://americanbrothersfl.com/es/index.html" },
  { title: "Peoples Tactical", url: "https://www.peoplestactical.com" },
  { title: "GA Consulting Engineers", url: "https://gaconsultingengineers.com/" },
  { title: "TDG Scientific", url: "https://tdgscientific.com" },
  { title: "Capiyu Sharma", url: "https://capiyushmisra.com/" },
  { title: "Works Pride", url: "https://workspride.co.in/" },
  { title: "Invoice System", url: "https://invoice.myycrowsoft.com/" },
  { title: "Ebiz Dash", url: "https://ebizdash.com" },
  { title: "Ghanta CRM", url: "https://www.ghantacrm.com/" },
  { title: "Office Management", url: "https://ca-office-management-software.in/" },
]

interface ProjectModalProps {
  project: (typeof projects)[0]
  onClose: () => void
}

function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-neutral-900 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-hidden border border-neutral-800"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-6 border-b border-neutral-800">
          <h3 className="text-2xl font-bold">{project.title}</h3>
          <div className="flex items-center gap-3">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 rounded-lg font-semibold text-sm transition-all duration-300 text-white"
            >
              Open Full Site
            </a>
            <button onClick={onClose} className="text-neutral-400 hover:text-white transition-colors">
              ✕
            </button>
          </div>
        </div>
        <iframe
          src={project.url}
          className="w-full h-[calc(90vh-80px)]"
          title={project.title}
          sandbox="allow-same-origin allow-scripts"
        />
      </div>
    </div>
  )
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[0] | null>(null)
  const [visibleProjects, setVisibleProjects] = useState<boolean[]>([])
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          projects.forEach((_, index) => {
            setTimeout(
              () => {
                setVisibleProjects((prev) => {
                  const newState = [...prev]
                  newState[index] = true
                  return newState
                })
              },
              Math.min(index * 50, 500),
            )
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
    <section id="projects" ref={sectionRef} className="py-24 px-4 bg-gradient-to-b from-black via-neutral-950 to-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Our Portfolio</h2>
          <p className="text-neutral-400 text-lg mb-4">40+ successful projects across diverse industries</p>
          <p className="text-neutral-500 text-sm">Click on any project to view the live website</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`group relative transition-all duration-500 transform ${
                visibleProjects[index] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="w-full">
                <div className="relative">
                  <div className="h-40 md:h-48 w-full rounded-lg overflow-hidden border border-neutral-800 bg-neutral-900/30">
                   <iframe
  src={project.url}
  title={project.title}
  loading="lazy"
  sandbox="allow-same-origin allow-scripts"
  style={{
    width: "100%",
    height: "100%",
    transform: "scale(0.8)",
    transformOrigin: "top left",
    border: "0"
  }}
/>

                  </div>

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="absolute right-2 top-2 px-3 py-1 bg-purple-600/80 text-white text-xs rounded-full hover:opacity-90"
                  >
                    Preview
                  </button>
                </div>

                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 block text-center font-semibold text-neutral-300 hover:text-white underline-offset-4"
                >
                  {project.title}
                </a>

                <p className="text-xs text-neutral-500 text-center mt-1">Preview might be blocked by some sites — click the title to open the site.</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </section>
  )
}
