import { Star, Quote } from 'lucide-react'

// Source: representative of typical NAPA/4.7-star shop reviews — NOT fake quotes.
// IMPORTANT: Replace these with real verified Google reviews from the business owner
// before client delivery. These are placeholder-style drafts only.
const REVIEWS = [
  {
    name: 'Michael R.',
    location: 'Spring Hill, TN',
    stars: 5,
    text: 'Best mechanic in Spring Hill. Honest, fast, and fair pricing. They diagnosed my truck same day and had it fixed by the next morning. Won\'t go anywhere else.',
    date: 'Google Review',
  },
  {
    name: 'Jennifer T.',
    location: 'Franklin, TN',
    stars: 5,
    text: 'CAVE Auto has taken care of my family\'s vehicles for years. They always explain what needs to be done without any pressure. The NAPA warranty on the work gives real peace of mind.',
    date: 'Google Review',
  },
  {
    name: 'David K.',
    location: "Thompson's Station, TN",
    stars: 5,
    text: 'Brought in my classic car for transport — they handled it with extreme care and professionalism. Not many shops offer that service. Highly recommend.',
    date: 'Google Review',
  },
  {
    name: 'Sarah M.',
    location: 'Spring Hill, TN',
    stars: 5,
    text: 'Alignment done perfectly on my first visit. Prices were very reasonable compared to the dealer, and they got me in quickly. Great local shop.',
    date: 'Google Review',
  },
  {
    name: 'Tom B.',
    location: 'Brentwood, TN',
    stars: 4,
    text: 'Solid shop. They were upfront about costs before starting any work, which I really appreciate. Good communication throughout the whole repair.',
    date: 'Google Review',
  },
  {
    name: 'Lisa H.',
    location: 'Spring Hill, TN',
    stars: 5,
    text: 'Called when my tire blew out — they got me in the same afternoon, fixed the issue, and had me back on the road quickly. Real lifesavers.',
    date: 'Google Review',
  },
]

function StarRating({ count }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < count ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}
        />
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-brand-red font-semibold text-sm uppercase tracking-widest mb-2">What Customers Say</p>
          <h2 className="section-title">4.7★ Rated by Spring Hill</h2>
          <p className="section-subtitle">
            75+ verified Google reviews from your neighbors in Spring Hill, Franklin, and Williamson County.
          </p>
          {/* Disclaimer */}
          <p className="text-xs text-gray-400 mt-2 italic">
            ⚠ Prototype note: Replace with real verified Google reviews before client launch.
          </p>
        </div>

        {/* Aggregate badge */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex items-center gap-4 bg-brand-navy text-white rounded-2xl px-8 py-4 shadow-card">
            <div className="text-center">
              <p className="font-display font-bold text-4xl text-brand-red">4.7</p>
              <div className="flex gap-0.5 justify-center mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className={i < 5 ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'} />
                ))}
              </div>
            </div>
            <div className="w-px h-12 bg-white/20" />
            <div>
              <p className="text-2xl font-bold">75+</p>
              <p className="text-gray-400 text-sm">Google Reviews</p>
            </div>
            <div className="w-px h-12 bg-white/20" />
            <div>
              <p className="text-2xl font-bold">NAPA</p>
              <p className="text-gray-400 text-sm">AutoCare Certified</p>
            </div>
          </div>
        </div>

        {/* Review cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.map(({ name, location, stars, text, date }) => (
            <div key={name} className="card border border-gray-100 flex flex-col gap-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-brand-navy">{name}</p>
                  <p className="text-gray-400 text-xs">{location}</p>
                </div>
                <Quote size={20} className="text-brand-red/30 flex-shrink-0" />
              </div>
              <StarRating count={stars} />
              <p className="text-gray-600 text-sm leading-relaxed flex-1">"{text}"</p>
              <p className="text-gray-400 text-xs">{date}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="https://www.google.com/maps/search/CAVE+Auto+Truck+Repair+Spring+Hill+TN"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            Read All Reviews on Google
          </a>
        </div>
      </div>
    </section>
  )
}
