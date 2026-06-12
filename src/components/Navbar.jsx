import { useState, useEffect } from 'react'
import { Sparkles } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/#about', label: 'About' },
    { to: '/projects', label: 'Work' },
  ]

  const handleLinkClick = (e, target) => {
    if (target.startsWith('/#')) {
      const hash = target.replace('/', '')
      if (window.location.pathname === '/') {
        e.preventDefault()
        const element = document.querySelector(hash)
        if (element) {
          const offsetPos = element.getBoundingClientRect().top + window.scrollY - 80
          window.scrollTo({ top: offsetPos, behavior: 'smooth' })
        }
      } else {
        window.location.href = target
      }
      setMenuOpen(false)
      return
    }

    if (target.startsWith('#')) {
      e.preventDefault()
      const element = document.querySelector(target)
      if (element) {
        const offsetPos = element.getBoundingClientRect().top + window.scrollY - 80
        window.scrollTo({ top: offsetPos, behavior: 'smooth' })
      }
      setMenuOpen(false)
      return
    }
    
    // Normal route link, let browser handle or use React Router
    setMenuOpen(false)
  }

  return (
    <nav className={`fixed top-0 inset-x-0 z-[1000] px-6 py-6 transition-all duration-500 ease-out 
        ${scrolled ? 'bg-bg/90 backdrop-blur-2xl border-b border-white/5 py-4 shadow-2xl' : 'bg-transparent'}`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* LOGO */}
        <a 
          href="/" 
          onClick={(e) => handleLinkClick(e, '/')}
          className="flex items-center gap-2 font-outfit text-2xl font-black tracking-tighter group transition-colors hover:text-white"
        >
          <Sparkles className="w-6 h-6 text-accent-1 animate-[spin_6s_linear_infinite]" />
          <span className="gradient-text group-hover:brightness-125 transition-all">Abhinav</span>
        </a>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex items-center gap-1.5 list-none">
          {navLinks.map(link => (
            <li key={link.to}>
              <a
                href={link.to}
                onClick={(e) => handleLinkClick(e, link.to)}
                className="px-5 py-2 font-outfit text-[0.9rem] font-semibold text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="ml-3">
            <a 
              href="#contact" 
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="btn-primary text-xs py-2.5 px-6"
            >
              Hire Me
            </a>
          </li>
        </ul>

        {/* MOBILE TOGGLE */}
        <button
          className="flex md:hidden flex-col gap-1.5 p-2 z-[1100]"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={`block w-6 h-0.5 bg-white transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* MOBILE DRAWER */}
      <div className={`fixed inset-0 z-[1001] bg-bg/98 backdrop-blur-3xl flex flex-col items-center justify-center gap-8 transition-all duration-500 md:hidden
        ${menuOpen ? 'translate-x-0 opacity-100' : 'translate-x-[100%] opacity-0'}`}
      >
        {navLinks.map(link => (
          <a
            key={link.to}
            href={link.to}
            onClick={(e) => handleLinkClick(e, link.to)}
            className="font-outfit text-4xl font-black text-gray-500 hover:text-white transition-colors"
          >
            {link.label}
          </a>
        ))}
        <a 
          href="#contact" 
          onClick={(e) => handleLinkClick(e, '#contact')}
          className="btn-primary text-xl px-12 py-5 mt-6"
        >
          Hire Me
        </a>
      </div>
    </nav>
  )
}
