import { Phone, Mail, MapPin, Facebook, Wrench, ExternalLink } from 'lucide-react'

const LINKS = {
  Services: [
    { label: 'Diagnostics & Engine',  href: '#services' },
    { label: 'Alignment & Steering',  href: '#services' },
    { label: 'Tires',                 href: '#services' },
    { label: 'Brakes & Safety',       href: '#services' },
    { label: 'Towing & Roadside',     href: '#services' },
    { label: 'Classic Car Transport', href: '#services' },
  ],
  Navigate: [
    { label: 'About Us',    href: '#about' },
    { label: 'Gallery',     href: '#gallery' },
    { label: 'Reviews',     href: '#reviews' },
    { label: 'FAQ',         href: '#faq' },
    { label: 'Contact',     href: '#contact' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-brand-navy border-t border-white/10">
      {/* Pre-footer CTA */}
      <div className="bg-brand-red">
        <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-display font-bold text-white text-2xl uppercase tracking-wide">
              Ready to Book?
            </p>
            <p className="text-red-100 text-sm mt-1">
              Call us or fill out the form — we'll confirm your appointment quickly.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href="tel:+16155934800" className="btn-secondary text-sm">
              <Phone size={16} /> (615) 593-4800
            </a>
            <a href="#contact" className="bg-white/10 hover:bg-white/20 text-white border border-white/30 font-semibold px-6 py-3 rounded-lg text-sm transition-colors inline-flex items-center justify-center gap-2">
              Book Online
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="md:col-span-1">
          <a href="#hero" className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-brand-red rounded-lg flex items-center justify-center">
              <Wrench className="text-white" size={20} />
            </div>
            <div className="leading-tight">
              <p className="font-display font-bold text-white text-lg tracking-wide uppercase">CAVE Auto</p>
              <p className="text-xs text-gray-400 -mt-0.5">& Truck Repair</p>
            </div>
          </a>
          <p className="text-gray-400 text-sm leading-relaxed">
            NAPA AutoCare Certified Center serving Spring Hill, Franklin, and Williamson County, TN.
          </p>
          {/* Social */}
          <div className="mt-5 flex gap-3">
            <a
              href="https://www.facebook.com/caveinstallation"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 bg-white/10 hover:bg-brand-red rounded-lg flex items-center justify-center transition-colors"
              aria-label="Facebook"
            >
              <Facebook size={16} className="text-white" />
            </a>
          </div>
        </div>

        {/* Link columns */}
        {Object.entries(LINKS).map(([heading, links]) => (
          <div key={heading}>
            <h3 className="font-display font-bold text-white uppercase tracking-wide text-sm mb-4">{heading}</h3>
            <ul className="space-y-2">
              {links.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Contact */}
        <div>
          <h3 className="font-display font-bold text-white uppercase tracking-wide text-sm mb-4">Contact</h3>
          <div className="space-y-3">
            <a href="tel:+16155934800" className="flex items-start gap-2 text-gray-400 hover:text-white text-sm transition-colors group">
              <Phone size={14} className="mt-0.5 flex-shrink-0 group-hover:text-brand-red" />
              (615) 593-4800
            </a>
            <a href="mailto:caveinstallation@gmail.com" className="flex items-start gap-2 text-gray-400 hover:text-white text-sm transition-colors group">
              <Mail size={14} className="mt-0.5 flex-shrink-0 group-hover:text-brand-red" />
              caveinstallation@gmail.com
            </a>
            <a
              href="https://maps.google.com/?q=3041+Jim+Warren+Rd+Spring+Hill+TN+37174"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2 text-gray-400 hover:text-white text-sm transition-colors group"
            >
              <MapPin size={14} className="mt-0.5 flex-shrink-0 group-hover:text-brand-red" />
              <span>3041 Jim Warren Rd<br />Spring Hill, TN 37174</span>
            </a>
            <a
              href="https://www.napaonline.com/en/autocare/?facilityId=697549"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-brand-gold hover:text-yellow-300 text-xs font-medium mt-2 transition-colors"
            >
              <ExternalLink size={12} /> NAPA AutoCare Profile
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-5 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} CAVE Auto & Truck Repair, Spring Hill, TN. All rights reserved.</p>
          <p>
            Website by{' '}
            <a href="mailto:svnk123@gmail.com" className="text-gray-400 hover:text-white transition-colors">
              Santosh
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
