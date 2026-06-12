import React from 'react'
import { useParams, Navigate, Link } from 'react-router-dom'
import { ExternalLink, ArrowRight, ArrowLeft, Terminal } from 'lucide-react'
import { projects } from '../data/projectsData'

const Github = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
)

export default function ProjectDetail() {
  const { id } = useParams()
  const project = projects.find(p => p.id === id)
  
  if (!project) {
    return <Navigate to="/projects" replace />
  }

  return (
    <div className="min-h-screen bg-bg text-white selection:bg-accent-1/30 pt-32 pb-32 px-6 md:px-12">
      <div className="max-w-6xl mx-auto animate-fade-up">
        
        {/* Back Link */}
        <Link to="/projects" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-12 font-outfit text-sm font-bold uppercase tracking-widest">
          <ArrowLeft className="w-4 h-4" /> Back to Projects
        </Link>

        {/* 1. PROJECT HEADING & TECH STACK ON TOP */}
        <div className="mb-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-8">
            <div>
              <span className="font-outfit text-sm font-black tracking-widest uppercase opacity-80 mb-4 block" style={{ color: project.color }}>
                {project.category}
              </span>
              <h1 className="font-outfit text-5xl lg:text-7xl font-black tracking-tighter leading-tight drop-shadow-lg">
                {project.title}
              </h1>
            </div>
            
            {/* Action Buttons floating on desktop */}
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <a 
                href={project.links.live} 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-primary py-3.5 px-7 flex items-center gap-2 group/btn text-sm"
                style={{ boxShadow: `0 10px 30px ${project.color}30` }}
              >
                Live Site <ExternalLink className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
              </a>
              <a 
                href={project.links.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-outline py-3.5 px-7 flex items-center gap-2 group/btn text-sm"
              >
                Source <Github className="w-4 h-4 transition-transform group-hover/btn:scale-110" />
              </a>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-3">
            {project.technologies.map(tech => (
              <span 
                key={tech} 
                className="px-4 py-2 rounded-lg text-sm font-bold tracking-wider bg-white/5 border border-white/10 text-gray-200 shadow-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* 3. TWO COLUMNS: ABSTRACT & SYSTEM MODULES */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 relative">
          {/* Subtle separator line for desktop */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-white/5 -translate-x-1/2" />

          {/* Left Side: Project Abstract */}
          <div>
            <h3 className="font-outfit text-2xl lg:text-3xl font-extrabold tracking-[2px] uppercase text-white mb-8 border-l-4 pl-5" style={{ borderColor: project.color }}>
              Project Abstract
            </h3>
            <div className="p-8 rounded-3xl bg-white/[0.01] border border-white/5 relative">
              {/* Quote mark decoration */}
              <div className="absolute top-4 left-4 text-6xl opacity-10 font-serif leading-none" style={{ color: project.color }}>"</div>
              
              <p className="text-gray-300 text-xl font-medium leading-relaxed mb-6 relative z-10">
                {project.shortDesc}
              </p>
              <p className="text-gray-400 text-lg leading-relaxed relative z-10">
                {project.description}
              </p>
            </div>
          </div>
          
          {/* Right Side: System Modules & Functions */}
          <div>
            <h3 className="font-outfit text-2xl lg:text-3xl font-extrabold tracking-[2px] uppercase text-white mb-8 border-l-4 pl-5" style={{ borderColor: project.color }}>
              System Modules <span className="opacity-50">&</span> Functions
            </h3>
            <ul className="space-y-6">
              {project.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-5 p-6 rounded-2xl bg-white/[0.01] border border-white/5 hover:bg-white/[0.03] transition-colors">
                  <div className="p-2 rounded-lg bg-white/5 border border-white/10 shrink-0">
                    <ArrowRight className="w-5 h-5" style={{ color: project.color }} />
                  </div>
                  <span className="leading-relaxed text-lg text-gray-300 pt-0.5">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 4. INTERFACE GALLERY */}
        {project.gallery && project.gallery.length > 0 && (
          <div className="mt-32">
            <div className="text-center mb-12">
              <span className="font-outfit text-sm font-black tracking-[4px] uppercase opacity-60 mb-2 block" style={{ color: project.color }}>
                Showcase
              </span>
              <h3 className="font-outfit text-4xl lg:text-5xl font-extrabold tracking-tighter text-white">
                Interface Gallery
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
              {project.gallery.map((img, i) => (
                <div 
                  key={i} 
                  className="aspect-video rounded-3xl overflow-hidden glass-card p-1.5 border border-white/5 transition-transform duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)] bg-white/5"
                >
                   <img src={img} alt={`Interface ${i+1}`} className="w-full h-full object-cover rounded-2xl opacity-90 hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. KEY FEATURES HIGHLIGHT */}
        <div className="mt-32 pt-24 border-t border-white/5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 max-w-6xl mx-auto">
            
            {/* Left Side: The Key Features List */}
            <div className="lg:col-span-7">
              <div className="text-left mb-12">
                <span className="font-outfit text-sm font-black tracking-[4px] uppercase opacity-60 mb-3 block" style={{ color: project.color }}>
                  Deep Dive
                </span>
                <h3 className="font-outfit text-4xl lg:text-5xl font-extrabold tracking-tighter text-white">
                  Key Features
                </h3>
              </div>
              
              <div className="space-y-5">
                {project.features.map((feature, i) => (
                  <div 
                    key={i} 
                    className="group flex flex-col sm:flex-row gap-6 items-center p-6 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] transition-all duration-500 hover:shadow-[0_15px_30px_rgba(0,0,0,0.4)]"
                  >
                    {/* Large floating index number */}
                    <div 
                      className="w-16 h-16 shrink-0 rounded-2xl flex items-center justify-center font-outfit text-2xl font-black shadow-[inset_0_0_20px_rgba(255,255,255,0.02)] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6" 
                      style={{ color: project.color, backgroundColor: `${project.color}15` }}
                    >
                      0{i + 1}
                    </div>
                    
                    {/* Feature content */}
                    <div className="flex-1 text-center sm:text-left">
                      <h4 className="text-xl font-bold text-white mb-1.5 font-outfit tracking-tight">
                        Core Capability {i + 1}
                      </h4>
                      <p className="text-gray-400 text-base leading-relaxed">
                        {feature}
                      </p>
                    </div>
                    
                    {/* Visual arrow indicator */}
                    <div 
                      className="hidden sm:flex shrink-0 w-10 h-10 rounded-full items-center justify-center border border-white/10 group-hover:scale-110 transition-transform bg-white/5 opacity-50 group-hover:opacity-100" 
                      style={{ color: project.color }}
                    >
                      <ArrowRight className="w-4 h-4 -rotate-45 group-hover:rotate-0 transition-transform duration-500" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Right side is intentionally left empty */}
            <div className="hidden lg:block lg:col-span-5"></div>

          </div>
        </div>

      </div>
    </div>
  )
}
