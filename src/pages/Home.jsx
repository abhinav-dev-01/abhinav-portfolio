import { useEffect, useRef, useState } from 'react'
import {
  Mail,
  ExternalLink,
  MapPin,
  GraduationCap,
  Briefcase,
  Code2,
  Sparkles,
  Send,
  Rocket,
  Zap,
  Bot,
  Database,
  Globe,
  Monitor,
  Cpu,
  Smartphone,
  Layers,
  Cloud,
  Layout
} from 'lucide-react'
import { projects } from '../data/projectsData'

/* ── Custom SVG Icons for Brands ── */
const Github = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
)

const Linkedin = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

const Whatsapp = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
)

const Figma = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z" />
    <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z" />
    <path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z" />
    <path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z" />
    <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z" />
  </svg>
)

/* ── Skill badges ── */
const skills = [
  { label: 'React', icon: <Code2 className="w-5 h-5 text-[#61dafb]" /> },
  { label: 'Node.js', icon: <Zap className="w-5 h-5 text-[#339933]" /> },
  { label: 'Python', icon: <Layout className="w-5 h-5 text-[#3776ab]" /> },
  { label: 'MongoDB', icon: <Database className="w-5 h-5 text-[#47a248]" /> },
  { label: 'TypeScript', icon: <Monitor className="w-5 h-5 text-[#3178c6]" /> },
  { label: 'Docker', icon: <Layers className="w-5 h-5 text-[#2496ed]" /> },
  { label: 'GraphQL', icon: <Layout className="w-5 h-5 text-[#e10098]" /> },
  { label: 'Figma', icon: <Figma className="w-5 h-5 text-[#f24e1e]" /> },
  { label: 'Next.js', icon: <Globe className="w-5 h-5 text-white" /> },
  { label: 'AWS', icon: <Cloud className="w-5 h-5 text-[#ff9900]" /> },
  { label: 'PostgreSQL', icon: <Database className="w-5 h-5 text-[#4169e1]" /> },
  { label: 'Tailwind', icon: <Layout className="w-5 h-5 text-[#06b6d4]" /> },
]



/* ── About Stats ──
const stats = [
  { value: '25+', label: 'Projects Built' },
  { value: '3+', label: 'Years Experience' },
  { value: '15+', label: 'Technologies' },
]
*/

/* ── Social Links ── */
const socials = [
  { label: 'GitHub', icon: <Github className="w-5 h-5" />, url: 'https://github.com/' },
  { label: 'LinkedIn', icon: <Linkedin className="w-5 h-5" />, url: 'https://www.linkedin.com/in/abhinav-p-dev' },
  { label: 'WhatsApp', icon: <Whatsapp className="w-5 h-5" />, url: 'https://wa.me/9778033362' },
  { label: 'Email', icon: <Mail />, url: 'https://mail.google.com/mail/?view=cm&fs=1&to=abhinavpadoli@gmail.com' },
]

/* ── Skill Proficiency ── */
const skillProficiency = [
  { label: 'React / Next.js', pct: 92, color: '#7c3aed' },
  { label: 'Node.js / Express', pct: 85, color: '#06b6d4' },
  { label: 'Python / FastAPI', pct: 78, color: '#10b981' },
  { label: 'MongoDB / PostgreSQL', pct: 80, color: '#f59e0b' },
]

/* ── Experience Timeline ── */
const experience = [
  { year: '2024–Now', role: 'Sr. Full-Stack Dev', company: 'Freelance & Startup Dev', desc: 'Building high-performance SaaS platforms and AI integrations.', color: '#7c3aed' },
  { year: '2022–2024', role: 'Frontend Engineer', company: 'TechCorp Solutions', desc: 'Managed React migrations and architecture for enterprise tools.', color: '#06b6d4' },
]

/* ── Education Timeline ── */
const education = [
  { year: '2022–2025', role: 'BSc Computer Science', company: 'CAS Cheemeni', desc: 'Completed Bachelor of Science in Computer Science with a focus on software engineering and web technologies.', color: '#06b6d4' },
  { year: '2020–2022', role: 'Biology Science', company: 'G.H.S.S CHAYOTH', desc: 'Completed higher secondary education in science stream with distinction.', color: '#f59e0b' },
]

export default function Home() {
  const heroRef = useRef(null)
  const [activeWord, setActiveWord] = useState(0)
  const [activeFilter, setActiveFilter] = useState('all')
  const [visibleCount, setVisibleCount] = useState(3)
  const words = ['Interfaces', 'Experiences', 'Products', 'Dreams']

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.difficulty === activeFilter)

  const displayedProjects = filteredProjects.slice(0, visibleCount)


  /* Parallax and rotating words */
  useEffect(() => {
    const hero = heroRef.current
    const handleMove = (e) => {
      const { clientX, clientY } = e
      const { innerWidth, innerHeight } = window
      const x = (clientX / innerWidth - 0.5) * 30
      const y = (clientY / innerHeight - 0.5) * 30
      hero.style.setProperty('--mx', `${x}px`)
      hero.style.setProperty('--my', `${y}px`)
    }
    window.addEventListener('mousemove', handleMove)
    const interval = setInterval(() => {
      setActiveWord((prev) => (prev + 1) % words.length)
    }, 3000)
    return () => {
      window.removeEventListener('mousemove', handleMove)
      clearInterval(interval)
    }
  }, [])

  /* Scroll Observer for skill bars */
  useEffect(() => {
    const bars = document.querySelectorAll('.skill-bar-fill')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.style.width = e.target.dataset.pct + '%'
          }
        })
      },
      { threshold: 0.1 }
    )
    bars.forEach((b) => observer.observe(b))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="bg-bg text-white selection:bg-accent-1/20 overflow-x-hidden">

      {/* ════════ HERO SECTION ════════ */}
      <section
        id="home"
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-[100px] pb-[60px] bg-grad-hero"
      >
        <div className="orb w-[500px] h-[500px] -top-32 -left-20 bg-accent-1/10" />
        <div className="orb w-[400px] h-[400px] top-10 -right-20 bg-accent-2/10 delay-[-2s]" />

        {/* 2-Column Grid Wrapper */}
        <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center text-left transition-transform duration-100 ease-linear animate-fade-up" style={{ transform: 'translate(calc(var(--mx, 0px) * 0.03), calc(var(--my, 0px) * 0.03))' }}>

          {/* Left Column: Text Content */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[0.82rem] font-bold bg-accent-1/15 border border-accent-1/35 text-violet-300 mb-7">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_green] animate-pulse-glow" />
              Available for Engineering Roles
            </div>

            <h1 className="font-outfit text-5xl md:text-7xl font-black leading-tight tracking-tight mb-6 text-left">
              Hi, I'm <span className="gradient-text">Abhinav</span><br />
              I build <span className="inline-block relative h-[1.1em] w-[220px] md:w-[350px] overflow-hidden align-bottom">
                {words.map((w, i) => (
                  <span key={w} className={`absolute inset-y-0 left-0 transition-all duration-1000 ease-in-out gradient-text ${i === activeWord ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
                    {w}
                  </span>
                ))}
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-400 max-w-[550px] leading-relaxed mb-10 text-left font-medium">
              Full-Stack Developer crafting <strong className="text-white font-bold decoration-accent-1 underline decoration-2 block md:inline font-outfit">premium performance</strong> web experiences.
            </p>

            <div className="flex gap-4 justify-start flex-wrap">
              <a href="#about" className="btn-primary">
                The Journey <Briefcase className="w-4 h-4 ml-1" />
              </a>
              <a href="/projects" className="btn-outline">
                Selected Work <Sparkles className="w-4 h-4 ml-1" />
              </a>
            </div>
          </div>

          {/* Right Column: Visual Console Graphic */}
          <div className="lg:col-span-5 hidden lg:block">
            <div className="relative w-full aspect-square max-w-[420px] mx-auto flex items-center justify-center">
              {/* Glowing background shapes */}
              <div className="absolute inset-0 bg-gradient-to-tr from-accent-1/20 to-accent-2/20 rounded-full blur-3xl opacity-60 animate-pulse" />
              <div className="absolute -top-10 -right-10 w-44 h-44 bg-accent-4/10 rounded-full blur-2xl animate-orb-float delay-1000" />

              {/* The Console Window */}
              <div className="w-full glass-card p-6 border border-white/10 relative z-10 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-500 hover:scale-[1.02] hover:border-accent-2/30">
                {/* macOS Window Controls */}
                <div className="flex items-center gap-2 mb-6 border-b border-white/5 pb-4">
                  <span className="w-3.5 h-3.5 rounded-full bg-[#ff5f56]" />
                  <span className="w-3.5 h-3.5 rounded-full bg-[#ffbd2e]" />
                  <span className="w-3.5 h-3.5 rounded-full bg-[#27c93f]" />
                  <span className="text-[0.65rem] font-mono text-gray-500 ml-3 tracking-widest uppercase">sys_terminal</span>
                </div>

                {/* Terminal Code Lines */}
                <div className="font-mono text-xs md:text-sm space-y-3.5 text-left text-gray-400">
                  <div className="flex items-center gap-2">
                    <span className="text-purple-400">➜</span>
                    <span className="text-violet-300">~</span>
                    <span className="text-white">init --developer</span>
                  </div>
                  <div className="text-emerald-400 pl-4 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    <span>System active. Ready to build.</span>
                  </div>
                  <div className="pl-4 space-y-1">
                    <p><span className="text-gray-500">const</span> <span className="text-cyan-300">developer</span> = &#123;</p>
                    <p className="pl-4">name: <span className="text-violet-300">'Abhinav'</span>,</p>
                    <p className="pl-4">role: <span className="text-violet-300">'Full Stack Engineer'</span>,</p>
                    <p className="pl-4">location: <span className="text-violet-300">'Kerala, IN'</span>,</p>
                    <p className="pl-4">focus: <span className="text-violet-300">['High Performance', 'Sleek UI']</span></p>
                    <p>&#125;;</p>
                  </div>
                  <div className="flex items-center gap-2 pt-2 text-[0.7rem] text-gray-500 border-t border-white/5">
                    <span className="text-cyan-400">⚡</span>
                    <span>MERN Stack • Python • AWS</span>
                  </div>
                </div>
              </div>

              {/* Floating elements behind/around the terminal */}
              <div className="absolute -bottom-8 -left-8 w-24 h-24 rounded-2xl glass-card flex flex-col items-center justify-center border border-white/10 shadow-lg animate-[orbFloat_6s_ease-in-out_infinite_alternate] z-20 hover:border-accent-1/50 transition-colors">
                <Code2 className="w-8 h-8 text-cyan-400 mb-1" />
                <span className="text-[0.55rem] font-bold tracking-widest uppercase text-gray-400">Stack</span>
              </div>
              <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full glass-card flex flex-col items-center justify-center border border-white/10 shadow-lg animate-[orbFloat_8s_ease-in-out_infinite_alternate] delay-500 z-0 hover:border-accent-2/50 transition-colors">
                <Sparkles className="w-7 h-7 text-purple-400 mb-0.5" />
                <span className="text-[0.55rem] font-bold tracking-widest uppercase text-gray-400 font-outfit">Design</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 text-[0.7rem] tracking-widest uppercase font-black">
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-accent-2 animate-[scrollLine_2s_infinite]" />
          <span>Scroll</span>
        </div>
      </section>

      {/* ════════ ABOUT SECTION ════════ */}
      <section id="about" className="relative z-10 max-w-7xl mx-auto px-6 py-24 scroll-mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

          <aside className="lg:col-span-4 flex flex-col gap-6 animate-fade-up">
            <div className="glass-card p-10 flex flex-col items-center text-center">
              <div className="relative w-44 h-44 mb-8">
                <div className="absolute inset-[-8px] rounded-full bg-grad-primary animate-ring-rotate" />
                <div className="absolute inset-[3px] rounded-full bg-bg z-[1]" />
                <img
                  src="/profile.jpg"
                  className="relative z-10 w-full h-full rounded-full object-cover border-4 border-bg shadow-2xl"
                  alt="Profile"
                />
              </div>
              <h2 className="font-outfit text-4xl font-black mb-1 tracking-tight">Abhinav</h2>
              <p className="gradient-text font-bold mb-6 italic">Full stack Developer</p>

              <div className="w-full space-y-4 py-6 border-y border-white/5 text-sm text-gray-400 text-left">
                <div className="flex items-center gap-3 font-semibold"><MapPin className="w-4 h-4" /> Ernakulam, Kerala</div>
                <div className="flex items-center gap-3 font-semibold"><GraduationCap className="w-4 h-4" /> BSc Computer Science</div>
                <div className="flex items-center gap-3 font-semibold"><Briefcase className="w-4 h-4" /> Junior Developer</div>
              </div>

              {/* Socials - Use Lucide Icons */}
              <div className="flex gap-3 justify-center my-6">
                {socials.map((s) => (
                  <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer"
                    className="w-11 h-11 flex items-center justify-center rounded-xl glass-card transition-all hover:-translate-y-1 hover:border-accent-1 hover:shadow-[0_0_20px_rgba(124,58,237,0.3)]">
                    {s.icon}
                  </a>
                ))}
              </div>

              <a href="https://mail.google.com/mail/?view=cm&fs=1&to=abhinavpadoli@gmail.com" target="_blank" rel="noopener noreferrer" className="btn-primary w-full justify-center">Get in Touch <Send className="w-4 h-4 ml-2" /></a>
            </div>
          </aside>

          <div className="lg:col-span-8 flex flex-col gap-16 animate-fade-up [animation-delay:200ms]">
            <div>
              <div className="inline-block gradient-text font-outfit text-xs font-bold tracking-[2px] uppercase mb-4">Background</div>
              <h3 className="font-outfit text-4xl font-extrabold mb-8 block tracking-tighter leading-tight">Crafting high-fidelity <br className="hidden md:block" /> digital experiences.</h3>
              <p className="text-gray-400 text-lg leading-relaxed mb-10">
                I specialize in full-stack architecture and interactive frontends.
                My focus is merging functional code with premium aesthetics.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-7">
                {skillProficiency.map(s => (
                  <div key={s.label}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-outfit text-[0.7rem] font-black uppercase tracking-widest">{s.label}</span>
                      <span className="text-xs font-bold" style={{ color: s.color }}>{s.pct}%</span>
                    </div>
                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                      <div className="skill-bar-fill h-full rounded-full transition-all duration-[1s] ease-out"
                        data-pct={s.pct} style={{ width: 0, backgroundColor: s.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-8">
              <div>
                <div className="inline-block gradient-text font-outfit text-xs font-bold tracking-[2px] uppercase mb-6 flex items-center gap-2">
                  <Briefcase className="w-4 h-4" /> Experience
                </div>
                <div className="relative pl-8 space-y-8 border-l border-white/5 ml-1">
                  {experience.map((item) => (
                    <div key={item.role} className="relative group">
                      <div className="absolute -left-[37px] top-6 w-2.5 h-2.5 rounded-full shadow-[0_0_10px_currentColor]"
                        style={{ backgroundColor: item.color, color: item.color }} />
                      <div className="glass-card p-6 py-5 hover:bg-white/[0.03] transition-colors">
                        <span className="text-[0.6rem] font-black text-gray-500 tracking-widest uppercase">{item.year}</span>
                        <h4 className="font-outfit font-bold mt-1 text-sm tracking-tight">{item.role}</h4>
                        <p className="text-[0.7rem] font-bold opacity-80 uppercase mb-2" style={{ color: item.color }}>{item.company}</p>
                        <p className="text-[0.75rem] text-gray-400 leading-relaxed italic">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="inline-block gradient-text font-outfit text-xs font-bold tracking-[2px] uppercase mb-6 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4" /> Education
                </div>
                <div className="relative pl-8 space-y-8 border-l border-white/5 ml-1">
                  {education.map((item) => (
                    <div key={item.role} className="relative group">
                      <div className="absolute -left-[37px] top-6 w-2.5 h-2.5 rounded-full shadow-[0_0_10px_currentColor]"
                        style={{ backgroundColor: item.color, color: item.color }} />
                      <div className="glass-card p-6 py-5 hover:bg-white/[0.03] transition-colors">
                        <span className="text-[0.6rem] font-black text-gray-500 tracking-widest uppercase">{item.year}</span>
                        <h4 className="font-outfit font-bold mt-1 text-sm tracking-tight">{item.role}</h4>
                        <p className="text-[0.7rem] font-bold opacity-80 uppercase mb-2" style={{ color: item.color }}>{item.company}</p>
                        <p className="text-[0.75rem] text-gray-400 leading-relaxed italic">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════ SKILLS MARQUEE ════════ */}
      <section className="py-24 overflow-hidden relative shadow-inner" id="skills">
        <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-bg to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-bg to-transparent z-10 pointer-events-none" />
        <div className="text-center mb-12 animate-fade-up">
          <div className="inline-block gradient-text font-outfit text-xs font-bold tracking-[2px] uppercase mb-4">The Stack</div>
          <h2 className="font-outfit text-4xl font-black tracking-tight">Technologies I Master</h2>
        </div>
        <div className="flex gap-6 whitespace-nowrap animate-[marquee_30s_linear_infinite] hover:[animation-play-state:paused] group py-8">
          {[...skills, ...skills].map((s, i) => (
            <div key={i} className="flex items-center gap-4 px-8 py-5 glass-card min-w-[220px] shadow-[0_8px_32px_rgba(0,0,0,0.4)] group-hover:border-accent-1/40 hover:scale-105 transition-all cursor-default">
              <div className="p-2.5 bg-white/5 rounded-lg border border-white/5">{s.icon}</div>
              <span className="font-outfit font-black text-base text-white/90 uppercase tracking-tight">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ════════ PROJECTS ════════ */}
      <section className="px-6 py-24 max-w-7xl mx-auto" id="projects">
        <div className="text-center mb-16 animate-fade-up">
          <div className="inline-block gradient-text font-outfit text-xs font-bold tracking-[2px] uppercase mb-4">Portfolio</div>
          <h2 className="font-outfit text-5xl font-black tracking-tighter">Selected Creations</h2>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 animate-fade-up">
          {['all', 'beginner', 'intermediate', 'advanced'].map((filter) => (
            <button
              key={filter}
              onClick={() => {
                setActiveFilter(filter)
                setVisibleCount(3)
              }}
              className={`px-6 py-2.5 rounded-full font-outfit text-xs font-black tracking-widest uppercase transition-all duration-300 border cursor-pointer ${activeFilter === filter
                ? 'bg-grad-primary text-white border-transparent shadow-[0_4px_20px_rgba(124,58,237,0.3)] scale-105'
                : 'bg-white/5 text-gray-400 hover:text-white border-white/10 hover:border-white/20'
                }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div key={activeFilter} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {displayedProjects.map((p) => (
            <article key={p.id} className="overflow-hidden glass-card group transition-all hover:translate-y-[-10px] hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col">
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

                <h3 className="font-outfit text-xl font-bold mb-3">{p.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-1">{p.shortDesc}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {p.technologies.slice(0, 3).map(tech => (
                    <span key={tech} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[0.65rem] font-black tracking-wider text-violet-300 uppercase">{tech}</span>
                  ))}
                </div>
                <a href={`/projects/${p.id}`} className="btn-outline w-full text-[0.8rem] py-3.5 tracking-widest font-black uppercase flex items-center justify-center gap-2 mt-auto">
                  Case Study <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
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
      </section>

      {/* ════════ CONTACT ═══════ */}
      <section id="contact" className="px-6 py-32 text-center relative overflow-hidden">
        <div className="orb w-[400px] h-[400px] bottom-0 left-1/2 -translate-x-1/2 bg-accent-1/20" />
        <div className="relative z-10 glass-card max-w-4xl mx-auto p-16 md:p-24 shadow-[0_30px_100px_rgba(0,0,0,0.8)]">
          <h2 className="font-outfit text-6xl font-black mb-8 tracking-tighter leading-none">Let's talk.</h2>
          <p className="text-gray-400 text-xl md:text-2xl mb-12 max-w-xl mx-auto leading-relaxed">Have a vision for a project? My expertise is ready to bring it to life.</p>
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=abhinavpadoli@gmail.com" target="_blank" rel="noopener noreferrer" className="btn-primary text-xl px-16 py-6 shadow-[0_10px_40px_rgba(124,58,237,0.4)]">
            Hire Me Now <Send className="w-5 h-5 ml-2" />
          </a>
        </div>
      </section>

      {/* ════════ FOOTER ════════ */}
      <footer className="py-16 text-center border-t border-white/5 text-gray-500 text-[0.7rem] uppercase tracking-widest font-black">
        © {new Date().getFullYear()} Abhinav Portfolio • Kerala • India
      </footer>

      <style>{`
        @keyframes scrollLine {
          0%, 100% { transform: scaleY(0); transform-origin: top; }
          50% { transform: scaleY(1); transform-origin: top; }
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}
