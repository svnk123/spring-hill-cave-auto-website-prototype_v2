import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const FAQS = [
  {
    q: 'Do you work on foreign (import) vehicles?',
    a: 'Yes — we service most domestic and foreign makes and models, including Toyota, Honda, Nissan, BMW, and more. Call us to confirm your specific vehicle.',
  },
  {
    q: 'What does being a NAPA AutoCare center mean for me?',
    a: 'As a NAPA AutoCare certified shop, qualifying repairs come with a nationwide 24-month / 24,000-mile Peace of Mind Warranty, honored at over 14,000 NAPA AutoCare locations across the country. So even if you\'re traveling, you\'re covered.',
  },
  {
    q: 'Do I need an appointment, or do you take walk-ins?',
    a: 'We recommend booking an appointment to reduce wait time — especially for diagnostic or alignment work. However, we do our best to accommodate walk-ins based on availability. Call us at (615) 593-4800 to check.',
  },
  {
    q: 'How much does an alignment or oil change cost?',
    a: 'Pricing depends on your vehicle and service needs. We provide honest, upfront estimates before starting any work — no surprise charges. Contact us or give us a call for a quick quote.',
  },
  {
    q: 'Do you offer towing services?',
    a: 'Yes. We offer towing for local and longer-distance needs. We also provide specialty transport for classic and collector vehicles. Call (615) 593-4800 for towing availability.',
  },
  {
    q: 'Where are you located and what are your hours?',
    a: 'We are located at 3041 Jim Warren Rd, Spring Hill, TN 37174. Hours: Monday–Thursday 8am–6pm, Friday 8am–4pm. Closed Saturday and Sunday.',
  },
  {
    q: 'Do you offer any warranties on repairs?',
    a: 'Yes. As a NAPA AutoCare center, qualifying repairs are backed by the NAPA Peace of Mind Warranty — 24 months or 24,000 miles, honored nationally. Ask us for details on your specific repair.',
  },
  {
    q: 'Can I get a quote before I bring my vehicle in?',
    a: 'Absolutely. Fill out our contact form or give us a call and we\'ll do our best to provide an estimate. For accurate pricing, a quick diagnostic may be needed once we see the vehicle.',
  },
]

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <button
        className="w-full flex items-center justify-between px-6 py-4 text-left bg-white hover:bg-gray-50 transition-colors"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="font-semibold text-brand-navy text-sm md:text-base pr-4">{q}</span>
        <ChevronDown
          size={18}
          className={`text-brand-red flex-shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <div className="px-6 pb-5 bg-white">
          <div className="h-px bg-gray-100 mb-4" />
          <p className="text-gray-600 text-sm leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  )
}

export default function FAQ() {
  return (
    <section id="faq" className="py-20 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-brand-red font-semibold text-sm uppercase tracking-widest mb-2">Got Questions?</p>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">
            Still have questions? Call us at{' '}
            <a href="tel:+16155934800" className="text-brand-red font-semibold hover:underline">
              (615) 593-4800
            </a>{' '}
            — we're happy to help.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map(item => (
            <FAQItem key={item.q} {...item} />
          ))}
        </div>
      </div>
    </section>
  )
}
