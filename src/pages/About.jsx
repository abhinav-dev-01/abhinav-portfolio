import { useEffect, useRef } from 'react'

/* ── Timeline entries ── */
const timeline = [
  {
    year: '2024 – Now',
    role: 'Senior Full-Stack Developer',
    company: 'Freelance',
    desc: 'Building scalable web platforms for startups and enterprises globally.',
    color: '#7c3aed',
  },
  {
    year: '2022 – 2024',
    role: 'Frontend Engineer',
    company: 'TechCorp Inc.',
    desc: 'Led the React migration, improving performance by 60% and UI consistency.',
    color: '#06b6d4',
  },
  {
    year: '2021 – 2022',
    role: 'Junior Developer',
    company: 'StartupXYZ',
    desc: 'Built RESTful APIs and contributed to mobile-first redesign projects.',
    color: '#ec4899',
  },
  {
    year: '2020 – 2022',
    role: 'Biology Science',
    company: 'G.H.S.S CHAYOTH',
    desc: 'Graduated with distinction. Active member of coding club & hackathon winner.',
    color: '#f59e0b',
  },
]

/* ── Skills with proficiency ── */
const skillBars = [
  { label: 'React / Next.js', pct: 92, color: '#7c3aed' },
  { label: 'Node.js / Express', pct: 85, color: '#06b6d4' },
  { label: 'Python / FastAPI', pct: 78, color: '#10b981' },
  { label: 'MongoDB / PostgreSQL', pct: 80, color: '#f59e0b' },
  { label: 'Docker / DevOps', pct: 68, color: '#ec4899' },
  { label: 'UI/UX & Figma', pct: 74, color: '#a78bfa' },
]

/* ── Social links ── */
const socials = [
  { label: 'GitHub', icon: '🐙', url: 'https://github.com/' },
  { label: 'LinkedIn', icon: '💼', url: 'https://www.linkedin.com/in/abhinav-p-dev' },
  { label: 'WhatsApp', icon: '💬', url: 'https://wa.me/9778033362' },
  { label: 'Email', icon: '✉️', url: 'https://mail.google.com/mail/?view=cm&fs=1&to=abhinavpadoli@gmail.com' },
]

export default function About() {
  const skillsRef = useRef(null)

  /* Animate skill bars on scroll into view */
  useEffect(() => {
    const bars = skillsRef.current?.querySelectorAll('.skill-bar-fill')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.width = entry.target.dataset.pct + '%'
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )
    bars?.forEach((b) => observer.observe(b))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-bg text-white selection:bg-accent-1/30">

      {/* ════════ BACKGROUND ORBS (Non-displacing) ════════ */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="orb w-[500px] h-[500px] -top-20 -left-20 bg-accent-1/10 opacity-50" />
        <div className="orb w-[400px] h-[400px] bottom-20 -right-20 bg-accent-2/10 opacity-50 delay-1000" />
      </div>

      {/* ════════ PAGE HERO ════════ */}
      <header className="relative z-10 pt-40 pb-20 px-6 text-center bg-grad-hero border-b border-white/5">
        <div className="inline-block gradient-text font-outfit text-sm font-bold tracking-[3px] uppercase mb-4 animate-fade-up">About Me</div>
        <h1 className="font-outfit text-5xl md:text-7xl font-black tracking-tighter leading-tight mb-4 animate-fade-up [animation-delay:100ms]">
          Crafting Digital <span className="gradient-text">Experiences</span>
        </h1>
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto animate-fade-up [animation-delay:200ms]">
          Passionate developer based in India, building high-performance web products with modern technology.
        </p>
      </header>

      {/* ════════ MAIN CONTENT ════════ */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* ── LEFT COLUMN: Profile & Stats (4 units) ── */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            {/* Profile Card */}
            <div className="glass-card p-8 flex flex-col items-center text-center">
              {/* Profile Image with Rotating Ring */}
              <div className="relative w-40 h-40 mb-6">
                <div className="absolute inset-[-6px] rounded-full bg-grad-primary animate-ring-rotate z-0" />
                <div className="absolute inset-[2px] rounded-full bg-bg z-[1]" />
                <img
                  src="/profile.jpg"
                  alt="Abhinav"
                  className="relative z-10 w-full h-full rounded-full object-cover border-4 border-bg"
                />
                <div className="absolute bottom-2 right-2 z-20 bg-bg p-1 px-3 rounded-full border border-green-500/40 text-[0.7rem] font-bold text-green-500 flex items-center gap-1.5 shadow-lg">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_6px_#22c55e] animate-pulse-glow" />
                  Online
                </div>
              </div>

              <h2 className="font-outfit text-3xl font-black mb-1">Abhinav</h2>
              <p className="gradient-text font-semibold mb-4">Full-Stack Developer</p>

              <div className="w-full space-y-3 py-6 my-2 border-y border-white/10 text-sm text-gray-400">
                <div className="flex items-center gap-3"><span>📍</span> Ernakulam, Kerala</div>
                <div className="flex items-center gap-3"><span>🎓</span> BSc Computer Science</div>
                <div className="flex items-center gap-3"><span>💼</span> Junior Developer</div>
                <div className="flex items-center gap-3"><span>🌐</span> Remote Friendly</div>
              </div>

              {/* Socials */}
              <div className="flex gap-3 justify-center my-4">
                {socials.map((s) => (
                  <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer"
                    className="w-11 h-11 flex items-center justify-center rounded-xl glass-card transition-all hover:-translate-y-1 hover:border-accent-1 hover:shadow-[0_0_20px_rgba(124,58,237,0.3)]">
                    {s.icon}
                  </a>
                ))}
              </div>

              <a href="#" className="btn-primary w-full justify-center mt-2">
                Get Resume ↓
              </a>
            </div>

            {/* Quick Numbers */}
            <div className="grid grid-cols-3 gap-3">
              {[{ v: '25+', l: 'Projects' }, { v: '3+', l: 'Years' }, { v: '15+', l: 'Tools' }].map(s => (
                <div key={s.l} className="glass-card p-4 text-center">
                  <span className="block font-outfit text-xl font-black gradient-text">{s.v}</span>
                  <span className="text-[0.65rem] text-gray-400 uppercase tracking-widest">{s.l}</span>
                </div>
              ))}
            </div>
          </aside>

          {/* ── RIGHT COLUMN: Bio, Skills, Experience (8 units) ── */}
          <div className="lg:col-span-8 space-y-16">

            {/* Bio Section */}
            <section className="animate-fade-up">
              <div className="inline-block gradient-text font-outfit text-xs font-bold tracking-[2px] uppercase mb-4">The Story</div>
              <h3 className="font-outfit text-3xl font-extrabold mb-6">Who am I?</h3>
              <div className="space-y-5 text-gray-400 leading-relaxed text-lg">
                <p>
                  I'm <strong className="text-white">Abhinav</strong>, a dedicated Full-Stack Developer with a pulse on modern UI and scalable backends.
                  My journey in tech began with a deep curiosity about how we can make complex systems feel simple for users.
                </p>
                <p>
                  I specialize in the <strong>MERN</strong> stack and <strong>Python</strong> microservices. My design philosophy is rooted in
                  minimalism and premium aesthetics—I believe that software should not only work perfectly but also look state-of-the-art.
                </p>
              </div>
            </section>

            {/* Skills & Confidence */}
            <section className="animate-fade-up" ref={skillsRef}>
              <div className="inline-block gradient-text font-outfit text-xs font-bold tracking-[2px] uppercase mb-4">Proficiency</div>
              <h3 className="font-outfit text-3xl font-extrabold mb-6">Expertise</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                {skillBars.map((s) => (
                  <div key={s.label}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-outfit text-sm font-semibold">{s.label}</span>
                      <span className="font-outfit text-sm font-bold" style={{ color: s.color }}>{s.pct}%</span>
                    </div>
                    <div className="h-[6px] bg-white/5 rounded-full overflow-hidden">
                      <div className="skill-bar-fill h-full rounded-full transition-all duration-[1.5s] ease-out shadow-[0_0_10px_currentColor]"
                        data-pct={s.pct} style={{ background: s.color, width: 0, color: s.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Experience Timeline */}
            <section className="animate-fade-up">
              <div className="inline-block gradient-text font-outfit text-xs font-bold tracking-[2px] uppercase mb-4">Milestones</div>
              <h3 className="font-outfit text-3xl font-extrabold mb-6">Work Experience</h3>
              <div className="relative pl-8 space-y-8 border-l border-white/10 ml-1">
                {timeline.map((item, i) => (
                  <div key={i} className="relative group">
                    {/* Pulsing Dot */}
                    <div className="absolute -left-[37px] top-6 w-3 h-3 rounded-full shadow-[0_0_12px_currentColor] transition-all group-hover:scale-150"
                      style={{ backgroundColor: item.color, color: item.color }} />

                    <div className="glass-card p-6 transition-all hover:bg-white/[0.03] hover:border-white/20">
                      <span className="text-[0.7rem] font-bold text-gray-500 uppercase tracking-widest">{item.year}</span>
                      <h4 className="font-outfit text-xl font-bold mt-1">{item.role}</h4>
                      <p className="font-semibold text-sm mb-3" style={{ color: item.color }}>{item.company}</p>
                      <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Small Interests Grid */}
            <section className="animate-fade-up pb-10">
              <div className="inline-block gradient-text font-outfit text-xs font-bold tracking-[2px] uppercase mb-4">Beyond Code</div>
              <h3 className="font-outfit text-3xl font-extrabold mb-6">Interests</h3>
              <div className="flex flex-wrap gap-3">
                {['AI & ML', 'UI/UX Design', 'Gaming', 'Photography', 'Philosophy', 'Tech Blogging'].map(interest => (
                  <div key={interest} className="px-5 py-2.5 glass-card text-sm font-medium hover:border-accent-2 transition-colors cursor-default">
                    {interest}
                  </div>
                ))}
              </div>
            </section>

          </div>
        </div>
      </main>

      {/* ════════ FOOTER ════════ */}
      <footer className="relative z-10 border-t border-white/5 py-10 text-center text-gray-500 text-sm">
        <p>© {new Date().getFullYear()} Abhinav Portfolio. Design by Antigravity.</p>
      </footer>
    </div>
  )
}
