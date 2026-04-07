import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, AlertCircle } from 'lucide-react'

const SERVICES_LIST = [
  'Diagnostics / Check Engine',
  'Wheel Alignment',
  'Tires (Mount, Balance, Rotation)',
  'Brakes',
  'Oil Change / Maintenance',
  'Towing / Roadside',
  'Classic Car Transport',
  'Other / Not Sure',
]

// ─── Form submission config ───────────────────────────────────────────────
// OPTION A (default): Formspree — create a free form at formspree.io
//   and replace FORMSPREE_ENDPOINT with your form ID, e.g.:
//   "https://formspree.io/f/xabcdefg"
//
// OPTION B: Web3Forms — free at web3forms.com, get an access_key
//   and update the fetch call below accordingly.
//
// OPTION C: Netlify Forms — add `netlify` attribute to <form>, remove fetch.
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/REPLACE_WITH_YOUR_FORM_ID'

export default function Contact() {
  const [form, setForm] = useState({
    name: '', phone: '', email: '', service: '', vehicle: '', message: '',
  })
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('success')
        setForm({ name: '', phone: '', email: '', service: '', vehicle: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="py-20 bg-brand-navy">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-start">
        {/* Left: info */}
        <div>
          <p className="text-brand-red font-semibold text-sm uppercase tracking-widest mb-2">Get In Touch</p>
          <h2 className="section-title text-white">Book an Appointment<br />or Request a Quote</h2>
          <p className="text-gray-400 mt-4 leading-relaxed">
            Fill out the form and we'll reach back to confirm your appointment or answer your question.
            You can also call or text us directly.
          </p>

          <div className="mt-8 space-y-5">
            <a
              href="tel:+16155934800"
              className="flex items-center gap-4 group"
            >
              <div className="w-12 h-12 bg-brand-red/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-brand-red transition-colors">
                <Phone size={20} className="text-brand-red group-hover:text-white transition-colors" />
              </div>
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-wide">Call or Text</p>
                <p className="text-white font-semibold group-hover:text-brand-red transition-colors">(615) 593-4800</p>
              </div>
            </a>

            <a
              href="mailto:caveinstallation@gmail.com"
              className="flex items-center gap-4 group"
            >
              <div className="w-12 h-12 bg-brand-red/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-brand-red transition-colors">
                <Mail size={20} className="text-brand-red group-hover:text-white transition-colors" />
              </div>
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-wide">Email</p>
                <p className="text-white font-semibold group-hover:text-brand-red transition-colors">caveinstallation@gmail.com</p>
              </div>
            </a>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-brand-red/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin size={20} className="text-brand-red" />
              </div>
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-wide">Address</p>
                <p className="text-white font-semibold">3041 Jim Warren Rd</p>
                <p className="text-gray-400 text-sm">Spring Hill, TN 37174</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-brand-red/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <Clock size={20} className="text-brand-red" />
              </div>
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-wide">Hours</p>
                <p className="text-white text-sm">Mon–Thu: 8:00 AM – 6:00 PM</p>
                <p className="text-white text-sm">Fri: 8:00 AM – 4:00 PM</p>
                <p className="text-gray-500 text-sm">Sat–Sun: Closed</p>
              </div>
            </div>
          </div>

          {/* Map embed placeholder */}
          <div className="mt-8 rounded-xl overflow-hidden border border-white/10 h-48 bg-brand-navymd flex items-center justify-center">
            <div className="text-center text-gray-600">
              <MapPin size={32} className="mx-auto mb-2 text-brand-red/40" />
              <p className="text-sm text-gray-500">Replace with Google Maps embed</p>
              <a
                href="https://maps.google.com/?q=3041+Jim+Warren+Rd+Spring+Hill+TN+37174"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-red text-xs hover:underline mt-1 inline-block"
              >
                Open in Google Maps →
              </a>
            </div>
          </div>
        </div>

        {/* Right: form */}
        <div className="bg-white rounded-2xl p-8 shadow-card">
          {status === 'success' ? (
            <div className="text-center py-12">
              <CheckCircle size={52} className="text-green-500 mx-auto mb-4" />
              <h3 className="font-display font-bold text-2xl text-brand-navy uppercase">Message Sent!</h3>
              <p className="text-gray-500 mt-3">
                We'll be in touch shortly to confirm your appointment. You can also call us at{' '}
                <a href="tel:+16155934800" className="text-brand-red font-semibold">(615) 593-4800</a>.
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="mt-6 btn-outline"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h3 className="font-display font-bold text-xl text-brand-navy uppercase tracking-wide">
                Request an Appointment
              </h3>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Your Name <span className="text-brand-red">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="John Smith"
                    value={form.name}
                    onChange={handleChange}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Phone Number <span className="text-brand-red">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="(615) 555-0100"
                    value={form.phone}
                    onChange={handleChange}
                    className="input-field"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Service Needed <span className="text-brand-red">*</span>
                </label>
                <select
                  name="service"
                  required
                  value={form.service}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="">Select a service…</option>
                  {SERVICES_LIST.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Year, Make & Model <span className="text-brand-red">*</span>
                </label>
                <input
                  type="text"
                  name="vehicle"
                  required
                  placeholder="e.g. 2019 Toyota Camry"
                  value={form.vehicle}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Additional Details
                </label>
                <textarea
                  name="message"
                  rows={3}
                  placeholder="Describe the issue or any details that would help us prepare…"
                  value={form.message}
                  onChange={handleChange}
                  className="input-field resize-none"
                />
              </div>

              {status === 'error' && (
                <div className="flex items-center gap-2 text-red-600 bg-red-50 rounded-lg px-4 py-3 text-sm">
                  <AlertCircle size={16} />
                  Something went wrong. Please call us at (615) 593-4800.
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-primary w-full text-base py-4 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'sending' ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Request Appointment
                  </>
                )}
              </button>

              <p className="text-gray-400 text-xs text-center">
                We typically respond within 1 business day. For urgent repairs, call{' '}
                <a href="tel:+16155934800" className="text-brand-red hover:underline">(615) 593-4800</a>.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
