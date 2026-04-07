import { Settings, Gauge, Circle, Truck, Car, Zap, Wrench, ThumbsUp } from 'lucide-react'

const SERVICES = [
  {
    icon: Settings,
    title: 'Diagnostics & Engine',
    desc: 'Full computer diagnostics, check-engine light diagnosis, engine repair and tune-ups for domestic and foreign vehicles.',
    popular: false,
  },
  {
    icon: Gauge,
    title: 'Alignment & Steering',
    desc: 'Precision wheel alignment, steering system inspection and repair. Improve handling and extend tire life.',
    popular: true,
  },
  {
    icon: Circle,
    title: 'Tires',
    desc: 'Tire mounting, balancing, rotation, and flat repair. We carry quality tires for all makes and models.',
    popular: false,
  },
  {
    icon: Truck,
    title: 'Towing & Roadside',
    desc: '24/7 towing for local and long-distance needs. Roadside assistance when you need it most.',
    popular: false,
  },
  {
    icon: Car,
    title: 'Classic Car Transport',
    desc: 'Specialty transport for classic and collector vehicles. White-glove care for your prized automobile.',
    popular: false,
  },
  {
    icon: Zap,
    title: 'Brakes & Safety',
    desc: 'Full brake inspection, pad and rotor replacement, brake fluid service. Keep your family safe on the road.',
    popular: false,
  },
  {
    icon: Wrench,
    title: 'Preventive Maintenance',
    desc: 'Oil changes, filter replacements, fluid checks and top-offs, belts, hoses, and scheduled maintenance.',
    popular: false,
  },
  {
    icon: ThumbsUp,
    title: 'Foreign & Domestic',
    desc: 'We work on most makes and models — cars, trucks, and SUVs. Ask us about your specific vehicle.',
    popular: false,
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-brand-red font-semibold text-sm uppercase tracking-widest mb-2">What We Do</p>
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            Full-service auto and truck repair for Spring Hill, Franklin, and all of Williamson County.
            NAPA parts. Warranty-backed work.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map(({ icon: Icon, title, desc, popular }) => (
            <div
              key={title}
              className={`card relative flex flex-col gap-4 ${
                popular ? 'border-2 border-brand-red ring-2 ring-brand-red/10' : 'border border-gray-100'
              }`}
            >
              {popular && (
                <span className="absolute -top-3 left-4 bg-brand-red text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  Most Requested
                </span>
              )}
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                popular ? 'bg-brand-red' : 'bg-brand-navy'
              }`}>
                <Icon size={22} className="text-white" />
              </div>
              <div>
                <h3 className="font-display font-bold text-brand-navy text-lg uppercase tracking-wide">{title}</h3>
                <p className="text-gray-500 text-sm mt-2 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-500 mb-4">Don't see your service listed? Give us a call — we likely do it.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contact" className="btn-primary">Book an Appointment</a>
            <a href="tel:+16155934800" className="btn-outline">Call (615) 593-4800</a>
          </div>
        </div>
      </div>
    </section>
  )
}
