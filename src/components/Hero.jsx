import { Phone, CalendarCheck, Star, ShieldCheck } from 'lucide-react'

const TRUST_ITEMS = [
  { icon: Star,         text: '4.7★ Rated',         sub: '75+ Google Reviews' },
  { icon: ShieldCheck,  text: 'NAPA AutoCare',       sub: 'Certified Center' },
  { icon: CalendarCheck,text: 'Mon–Fri',             sub: 'Open 8am–6pm (Fri 4pm)' },
  { icon: Phone,        text: '(615) 593-4800',      sub: 'Call or Text Us' },
]

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center bg-brand-navy overflow-hidden pt-24"
    >
      {/* Background texture */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 40px,
              rgba(255,255,255,0.3) 40px,
              rgba(255,255,255,0.3) 41px
            )`,
          }}
        />
      </div>

      {/* Red accent bar */}
      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-brand-red" />

      <div className="relative max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
        {/* Copy */}
        <div>
          {/* NAPA badge */}
          <span className="badge-napa mb-6 inline-flex">
            <ShieldCheck size={14} /> NAPA AutoCare Certified Center
          </span>

          <h1 className="font-display text-5xl md:text-6xl font-bold text-white leading-tight uppercase tracking-wide">
            Spring Hill's <br />
            <span className="text-brand-red">Trusted</span> Auto<br />
            & Truck Repair
          </h1>

          <p className="mt-6 text-gray-300 text-lg leading-relaxed max-w-lg">
            From oil changes and alignment to towing and classic car care — CAVE Auto has
            been keeping Spring Hill, Franklin, and Williamson County drivers on the road.
            Honest work. Fair prices. Done right.
          </p>

          {/* Rating line */}
          <div className="mt-6 flex items-center gap-2">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  className={i < 5 ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}
                />
              ))}
            </div>
            <span className="text-white font-semibold">4.7</span>
            <span className="text-gray-400 text-sm">· 75+ verified reviews</span>
          </div>

          {/* CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a href="#contact" className="btn-primary text-base px-8 py-4">
              <CalendarCheck size={18} />
              Book an Appointment
            </a>
            <a href="tel:+16155934800" className="btn-secondary text-base px-8 py-4">
              <Phone size={18} />
              Call (615) 593-4800
            </a>
          </div>

          <p className="mt-4 text-gray-500 text-sm">
            3041 Jim Warren Rd, Spring Hill, TN 37174 &nbsp;·&nbsp; Mon–Thu 8am–6pm &nbsp;·&nbsp; Fri 8am–4pm
          </p>
        </div>

        {/* Visual card — shop exterior photo */}
        <div className="hidden md:block">
          <div className="relative">
            {/* Shop exterior image
                ─────────────────────────────────────────────────────────────────
                ACTION REQUIRED: Save the shop photo as  public/shop-exterior.jpg
                The image will appear automatically once the file is in place.
                ─────────────────────────────────────────────────────────────────
            */}
            <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-brand-navymd border border-white/10">
              <img
                src="/shop-exterior.jpg"
                alt="CAVE Auto &amp; Truck Repair — Spring Hill, TN"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                  e.currentTarget.nextElementSibling.style.display = 'flex'
                }}
              />
              {/* Fallback shown only when shop-exterior.jpg is missing */}
              <div className="inset-0 w-full h-full hidden flex-col items-center justify-center text-center p-8"
                   style={{ position: 'absolute', top: 0, left: 0 }}>
                <div className="w-24 h-24 mx-auto mb-4 bg-brand-red/20 rounded-full flex items-center justify-center">
                  <svg viewBox="0 0 80 80" className="w-16 h-16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="80" height="80" rx="40" fill="#DC2626" fillOpacity="0.1"/>
                    <path d="M20 55L28 35h24l8 20H20z" stroke="#DC2626" strokeWidth="2" fill="none"/>
                    <circle cx="29" cy="57" r="4" stroke="#DC2626" strokeWidth="2" fill="none"/>
                    <circle cx="51" cy="57" r="4" stroke="#DC2626" strokeWidth="2" fill="none"/>
                    <path d="M28 43h24M32 39l-2-8h16l-2 8" stroke="#DC2626" strokeWidth="2" strokeLinecap="round"/>
                    <path d="M48 35l4-6M32 35l-4-6" stroke="#D97706" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
                <p className="text-brand-red font-display font-bold text-xl uppercase">CAVE Auto</p>
                <p className="text-gray-500 text-sm mt-1">Save shop photo as public/shop-exterior.jpg</p>
              </div>
            </div>

            {/* Floating review card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-card p-4 w-56">
              <div className="flex gap-0.5 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-800 text-sm font-medium leading-snug">
                "Best mechanic in Spring Hill. Honest, fast, and fair!"
              </p>
              <p className="text-gray-400 text-xs mt-1.5">— Google Review</p>
            </div>

            {/* Floating NAPA badge */}
            <div className="absolute -top-4 -right-4 bg-brand-goldlt border-2 border-brand-gold rounded-xl shadow-card px-4 py-2 text-center">
              <p className="text-brand-gold font-display font-bold text-sm uppercase tracking-wide">NAPA</p>
              <p className="text-brand-gold text-xs font-medium">AutoCare</p>
            </div>
          </div>
        </div>
      </div>

      {/* Trust bar */}
      <div className="relative bg-brand-navymd border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {TRUST_ITEMS.map(({ icon: Icon, text, sub }) => (
            <div key={text} className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-red/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Icon size={18} className="text-brand-red" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">{text}</p>
                <p className="text-gray-400 text-xs">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
