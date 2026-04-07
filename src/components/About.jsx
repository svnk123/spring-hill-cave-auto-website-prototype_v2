import { ShieldCheck, Award, MapPin, Clock, Users, CheckCircle } from 'lucide-react'

const TRUST_POINTS = [
  { icon: ShieldCheck, label: 'NAPA AutoCare Certified', desc: 'Backed by NAPA\'s nationwide warranty and parts quality guarantee.' },
  { icon: Award,       label: '4.7★ Customer Rating',   desc: '75+ verified reviews on Google from Spring Hill neighbors.' },
  { icon: Users,       label: 'Domestic & Foreign',      desc: 'We service most makes and models — cars, trucks, and SUVs.' },
  { icon: MapPin,      label: 'Spring Hill Local',        desc: 'Proudly serving Spring Hill, Franklin, and Williamson County.' },
]

const SERVICE_AREA = [
  'Spring Hill', 'Franklin', "Thompson's Station",
  'Brentwood', 'Nolensville', 'Columbia',
]

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-14 items-center">
        {/* Left: visual */}
        <div className="relative">
          {/* Main placeholder image */}
          <div className="w-full aspect-square max-w-md mx-auto rounded-2xl bg-brand-navy flex items-center justify-center overflow-hidden">
            <div className="text-center p-8">
              <div className="w-32 h-32 mx-auto mb-6 bg-brand-red/20 rounded-full flex items-center justify-center">
                <ShieldCheck size={64} className="text-brand-red" />
              </div>
              <p className="text-white font-display font-bold text-2xl uppercase tracking-wide">NAPA AutoCare</p>
              <p className="text-gray-400 mt-1 text-sm">Certified Service Center</p>
              {/* TODO: Replace with real team/shop photo */}
            </div>
          </div>

          {/* Overlay card: Service Area */}
          <div className="absolute -bottom-6 -right-4 md:right-0 bg-white rounded-xl shadow-card p-5 w-52">
            <p className="text-brand-navy font-display font-bold text-sm uppercase tracking-wide mb-3 flex items-center gap-1.5">
              <MapPin size={14} className="text-brand-red" /> Service Area
            </p>
            <ul className="space-y-1">
              {SERVICE_AREA.map(city => (
                <li key={city} className="flex items-center gap-1.5 text-gray-600 text-xs">
                  <CheckCircle size={11} className="text-brand-red flex-shrink-0" /> {city}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: copy */}
        <div>
          <p className="text-brand-red font-semibold text-sm uppercase tracking-widest mb-2">About Us</p>
          <h2 className="section-title text-left">Honest Work.<br />Fair Prices.<br />Done Right.</h2>

          <p className="mt-6 text-gray-600 leading-relaxed">
            CAVE Auto & Truck Repair has been a trusted name in Spring Hill for years. As a{' '}
            <strong className="text-brand-navy">NAPA AutoCare certified center</strong>, we hold ourselves to the
            highest standards of workmanship and parts quality — giving you the peace of mind of a
            nationwide warranty on every qualifying repair.
          </p>
          <p className="mt-4 text-gray-600 leading-relaxed">
            We work on most domestic and foreign makes and models. Whether you drive a daily
            commuter, a heavy-duty truck, or a classic car you want transported safely — our team
            has the skills and equipment to get it done.
          </p>

          {/* Trust points */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TRUST_POINTS.map(({ icon: Icon, label, desc }) => (
              <div key={label} className="flex items-start gap-3">
                <div className="w-9 h-9 bg-brand-redlt rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon size={16} className="text-brand-red" />
                </div>
                <div>
                  <p className="text-brand-navy font-semibold text-sm">{label}</p>
                  <p className="text-gray-500 text-xs mt-0.5 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Hours */}
          <div className="mt-8 bg-gray-50 rounded-xl p-5 border border-gray-100">
            <p className="text-brand-navy font-display font-bold uppercase tracking-wide text-sm mb-3 flex items-center gap-1.5">
              <Clock size={14} className="text-brand-red" /> Hours of Operation
            </p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
              <span className="text-gray-500">Monday – Thursday</span>
              <span className="text-brand-navy font-medium">8:00 AM – 6:00 PM</span>
              <span className="text-gray-500">Friday</span>
              <span className="text-brand-navy font-medium">8:00 AM – 4:00 PM</span>
              <span className="text-gray-500">Saturday – Sunday</span>
              <span className="text-gray-400 italic">Closed</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
