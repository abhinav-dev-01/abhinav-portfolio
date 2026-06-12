import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../data/projectsData'

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [visibleCount, setVisibleCount] = useState(3)
  const cardsRef = useRef([])

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.difficulty === activeFilter)

  const displayedProjects = filteredProjects.slice(0, visibleCount)



  useEffect(() => {
    // Clear and reset card refs on filter or visibleCount change
    cardsRef.current = []

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0')
            entry.target.classList.remove('opacity-0', 'translate-y-12')
          }
        })
      },
      { threshold: 0.05 }
    )
    
    // Slight delay to allow DOM nodes to settle
    const timeoutId = setTimeout(() => {
      cardsRef.current.forEach((card) => {
        if (card) observer.observe(card)
      })
    }, 50)

    return () => {
      clearTimeout(timeoutId)
      observer.disconnect()
    }
  }, [activeFilter, visibleCount])

  return (
    <div className="min-h-screen bg-bg text-white selection:bg-accent-1/30">
      
      {/* ════════ BACKGROUND ORBS ════════ */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="orb w-[600px] h-[600px] -top-32 -left-32 bg-accent-1/5 opacity-40 blur-[100px]" />
        <div className="orb w-[500px] h-[500px] bottom-0 -right-20 bg-accent-2/10 opacity-40 blur-[100px] delay-1000" />
      </div>

      {/* ════════ PAGE HERO ════════ */}
      <header className="relative z-10 pt-40 pb-20 px-6 text-center border-b border-white/5 bg-grad-hero">
        <div className="inline-block gradient-text font-outfit text-sm font-bold tracking-[3px] uppercase mb-4 animate-fade-up">Case Studies</div>
        <h1 className="font-outfit text-5xl md:text-7xl font-black tracking-tighter leading-tight mb-4 animate-fade-up [animation-delay:100ms]">
          Selected <span className="gradient-text">Work</span>
        </h1>
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto animate-fade-up [animation-delay:200ms]">
          A curated gallery of my latest full-stack and frontend projects.
        </p>
      </header>

      {/* ════════ PROJECTS GALLERY ════════ */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        
        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-16 animate-fade-up [animation-delay:300ms]">
          {['all', 'beginner', 'intermediate', 'advanced'].map((filter) => (
            <button
              key={filter}
              onClick={() => {
                setActiveFilter(filter)
                setVisibleCount(3)
              }}
              className={`px-6 py-2.5 rounded-full font-outfit text-xs font-black tracking-widest uppercase transition-all duration-300 border cursor-pointer ${
                activeFilter === filter
                  ? 'bg-grad-primary text-white border-transparent shadow-[0_4px_20px_rgba(124,58,237,0.3)] scale-105'
                  : 'bg-white/5 text-gray-400 hover:text-white border-white/10 hover:border-white/20'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div key={activeFilter} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {displayedProjects.map((p, index) => (
            <Link 
              key={p.id} 
              to={`/projects/${p.id}`}
              ref={el => cardsRef.current[index] = el}
              className="block opacity-0 translate-y-12 transition-all duration-700 ease-out"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <article className="h-full overflow-hidden glass-card group transition-all hover:translate-y-[-10px] hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col">
                {/* Project Image Header */}
                <div className="relative h-48 w-full overflow-hidden bg-white/5 border-b border-white/5">
                  <img 
                    src={p.image} 
                    alt={p.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-2 via-transparent to-transparent opacity-90" />
                  
                  {/* Floating Tech Icon */}
                  <div className="absolute bottom-4 left-6 flex items-center justify-center w-12 h-12 rounded-xl backdrop-blur-xl bg-white/10 border border-white/15 shadow-xl transition-transform duration-500 group-hover:rotate-12">
                    <div className="w-6 h-6 flex items-center justify-center [&>svg]:w-6 [&>svg]:h-6 [&>svg]:text-white">
                      {p.icon}
                    </div>
                  </div>
                </div>

                <div className="p-8 flex flex-col flex-1 pt-6">
                  <span className="text-[0.65rem] font-black tracking-widest uppercase opacity-75 mb-2 block" style={{ color: p.color }}>
                    {p.category} • {p.difficulty}
                  </span>
                  
                  <h3 className="font-outfit text-2xl font-bold mb-3 tracking-tight">{p.title}</h3>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {p.technologies.slice(0, 3).map(tech => (
                      <span key={tech} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[0.65rem] font-black tracking-wider text-white/70 uppercase">
                        {tech}
                      </span>
                    ))}
                    {p.technologies.length > 3 && (
                      <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[0.65rem] font-black tracking-wider text-white/50 uppercase">
                        +{p.technologies.length - 3}
                      </span>
                    )}
                  </div>
                  
                  <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-1">{p.shortDesc}</p>
                  
                  <div className="pt-4 border-t border-white/5 mt-auto">
                    <span className="text-xs font-bold tracking-[2px] uppercase text-gray-500 group-hover:text-white transition-colors" style={{ color: p.color }}>
                      View Case Study →
                    </span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>

        {/* Fetch More Button */}
        {filteredProjects.length > visibleCount && (
          <div className="flex justify-center mt-16 animate-fade-up">
            <button
              onClick={() => setVisibleCount(prev => prev + 3)}
              className="btn-outline px-10 py-4 font-outfit text-xs font-black uppercase tracking-widest cursor-pointer hover:border-accent-1 hover:text-accent-1 hover:shadow-[0_4px_20px_rgba(124,58,237,0.2)]"
            >
              Fetch More
            </button>
          </div>
        )}
      </main>

      {/* ════════ FOOTER CALL TO ACTION ════════ */}
      <section className="relative overflow-hidden py-32 border-t border-white/5 bg-grad-hero">
        <div className="max-w-4xl mx-auto px-6 text-center z-10 relative">
          <h2 className="font-outfit text-5xl font-black mb-6 tracking-tighter">Ready to start?</h2>
          <p className="text-gray-400 text-xl mb-10 max-w-2xl mx-auto">
            Let's collaborate and bring your next visionary idea to life.
          </p>
          <a href="/#contact" className="btn-primary text-lg px-12 py-5 shadow-[0_10px_40px_rgba(124,58,237,0.3)]">
            Contact Me
          </a>
        </div>
      </section>
      
      <footer className="relative z-10 border-t border-white/5 py-10 text-center text-gray-500 text-sm">
        <p>© {new Date().getFullYear()} Abhinav Portfolio. Design by Antigravity.</p>
      </footer>
    </div>
  )
}
