import { useState, useEffect } from 'react'
import { Menu, X, Phone, Wrench } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Services',    href: '#services' },
  { label: 'About',       href: '#about' },
  { label: 'Gallery',     href: '#gallery' },
  { label: 'Reviews',     href: '#reviews' },
  { label: 'FAQ',         href: '#faq' },
  { label: 'Contact',     href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen]       = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-brand-navy shadow-lg' : 'bg-brand-navy/95 backdrop-blur-sm'
      }`}
    >
      {/* Top bar — phone */}
      <div className="bg-brand-red hidden md:block">
        <div className="max-w-6xl mx-auto px-4 py-1.5 flex justify-between items-center text-sm text-white">
          <span className="flex items-center gap-1.5">
            <Wrench size={13} />
            NAPA AutoCare Center — Spring Hill, TN
          </span>
          <a href="tel:+16155934800" className="flex items-center gap-1.5 font-semibold hover:text-red-100 transition-colors">
            <Phone size={13} />
            (615) 593-4800
          </a>
        </div>
      </div>

      <nav className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-brand-red rounded-lg flex items-center justify-center group-hover:bg-brand-reddk transition-colors">
            <Wrench className="text-white" size={20} />
          </div>
          <div className="leading-tight">
            <p className="font-display font-bold text-white text-lg tracking-wide uppercase">CAVE Auto</p>
            <p className="text-xs text-gray-400 -mt-0.5">& Truck Repair</p>
          </div>
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className="text-gray-300 hover:text-white text-sm font-medium transition-colors"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <a
          href="#contact"
          className="hidden md:inline-flex btn-primary text-sm"
        >
          Book Appointment
        </a>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-brand-navymd border-t border-white/10 px-4 pb-4">
          <a href="tel:+16155934800" className="flex items-center gap-2 text-brand-red font-semibold py-3 border-b border-white/10">
            <Phone size={16} /> (615) 593-4800
          </a>
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="block text-gray-300 hover:text-white py-3 border-b border-white/5 text-sm font-medium"
            >
              {label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="btn-primary w-full mt-4 text-center text-sm">
            Book Appointment
          </a>
        </div>
      )}
    </header>
  )
}
