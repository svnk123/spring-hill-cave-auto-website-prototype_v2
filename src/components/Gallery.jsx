import { Camera, ExternalLink, Download } from 'lucide-react'
import { useState } from 'react'

// ─────────────────────────────────────────────────────────────────────────────
// HOW TO ADD REAL GALLERY PHOTOS
// ─────────────────────────────────────────────────────────────────────────────
// 1. Visit each Facebook link below (opens in new tab)
// 2. Right-click the photo → "Save image as…"
// 3. Save it to:  public/gallery/photo-1.jpg  (photo-2.jpg, photo-3.jpg, …)
// 4. The <img> tags below will automatically display them instead of placeholders
// ─────────────────────────────────────────────────────────────────────────────

const GALLERY_ITEMS = [
  {
    id: 1,
    local: '/gallery/photo-1.jpg',
    fbUrl: 'https://www.facebook.com/photo/?fbid=1564675761648355',
    label: 'Shop / Work Photo 1',
    tag: 'Shop',
  },
  {
    id: 2,
    local: '/gallery/photo-2.jpg',
    fbUrl: 'https://www.facebook.com/photo/?fbid=1429210028528263',
    label: 'Shop / Work Photo 2',
    tag: 'Service',
  },
  {
    id: 3,
    local: '/gallery/photo-3.jpg',
    fbUrl: 'https://www.facebook.com/photo/?fbid=1305098534272747',
    label: 'Shop / Work Photo 3',
    tag: 'Repair',
  },
  {
    id: 4,
    local: '/gallery/photo-4.jpg',
    fbUrl: 'https://www.facebook.com/photo/?fbid=1305098287606105',
    label: 'Shop / Work Photo 4',
    tag: 'Repair',
  },
  {
    id: 5,
    local: '/gallery/photo-5.jpg',
    fbUrl: 'https://www.facebook.com/photo/?fbid=1305097960939471',
    label: 'Shop / Work Photo 5',
    tag: 'Shop',
  },
  {
    id: 6,
    local: '/gallery/photo-6.jpg',
    fbUrl: 'https://www.facebook.com/photo/?fbid=1289239712525296',
    label: 'Shop / Work Photo 6',
    tag: 'Tires',
  },
  {
    id: 7,
    local: '/gallery/photo-7.jpg',
    fbUrl: 'https://www.facebook.com/photo/?fbid=1146533726795896',
    label: 'Shop / Work Photo 7',
    tag: 'Classic Cars',
  },
  {
    id: 8,
    local: '/gallery/photo-8.jpg',
    fbUrl: 'https://www.facebook.com/photo/?fbid=1091871752262094',
    label: 'Shop / Work Photo 8',
    tag: 'Team',
  },
]

// Fallback gradient palette (shown when local image file is missing)
const PALETTE = [
  'from-slate-700 to-slate-900',
  'from-red-800 to-slate-900',
  'from-slate-800 to-slate-950',
  'from-zinc-700 to-zinc-900',
  'from-neutral-700 to-slate-900',
  'from-gray-700 to-gray-900',
  'from-stone-700 to-slate-900',
  'from-red-900 to-zinc-900',
]

function GalleryCard({ item, idx }) {
  const [imgLoaded, setImgLoaded] = useState(false)
  const [imgError, setImgError] = useState(false)

  return (
    <div className="relative aspect-[4/3] rounded-xl overflow-hidden group">
      {/* Real photo — displayed when public/gallery/photo-N.jpg exists */}
      {!imgError && (
        <img
          src={item.local}
          alt={item.label}
          className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setImgLoaded(true)}
          onError={() => setImgError(true)}
        />
      )}

      {/* Gradient fallback — shown while image loads or if file is missing */}
      {(!imgLoaded || imgError) && (
        <div className={`absolute inset-0 bg-gradient-to-br ${PALETTE[idx % PALETTE.length]} flex flex-col items-center justify-center`}>
          <Camera size={32} className="text-white/20 mb-2" />
          <p className="text-white/30 text-xs font-medium text-center px-4">{item.label}</p>
        </div>
      )}

      {/* Hover overlay — always links to Facebook source */}
      <div className="absolute inset-0 bg-brand-navy/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3 p-4">
        <p className="text-white font-semibold text-sm text-center">{item.label}</p>
        <a
          href={item.fbUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-medium px-3 py-1.5 rounded-lg border border-white/20 transition-colors"
          onClick={(e) => e.stopPropagation()}
        >
          <Download size={12} />
          View &amp; Download on Facebook
        </a>
      </div>

      {/* Tag badge */}
      <span className="absolute top-3 left-3 bg-white/10 backdrop-blur-sm text-white text-xs font-medium px-2.5 py-1 rounded-full border border-white/20 pointer-events-none">
        {item.tag}
      </span>
    </div>
  )
}

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 bg-brand-navy">
      <div className="max-w-6xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-brand-red font-semibold text-sm uppercase tracking-widest mb-2">Our Work</p>
          <h2 className="section-title text-white">Photo Gallery</h2>
          <p className="text-gray-400 mt-3 text-lg max-w-2xl mx-auto">
            A look inside our shop and the work we do every day for Spring Hill drivers.
          </p>
        </div>

        {/* Setup instructions — remove this block once real photos are in place */}
        <div className="mb-8 bg-brand-gold/10 border border-brand-gold/30 rounded-xl p-4 flex items-start gap-3">
          <Camera size={18} className="text-brand-gold flex-shrink-0 mt-0.5" />
          <div className="text-brand-gold text-sm">
            <p className="font-semibold mb-1">To activate real gallery photos:</p>
            <ol className="list-decimal list-inside space-y-0.5 text-brand-gold/80">
              <li>Hover any card below → click "View &amp; Download on Facebook"</li>
              <li>Right-click the photo → Save image as…</li>
              <li>Save to <code className="bg-white/10 px-1 rounded text-xs">public/gallery/photo-1.jpg</code> (photo-2.jpg, …)</li>
              <li>Photos replace placeholders automatically — delete this notice when done</li>
            </ol>
          </div>
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {GALLERY_ITEMS.map((item, idx) => (
            <GalleryCard key={item.id} item={item} idx={idx} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-gray-500 text-sm mb-4">See more of our work on Facebook.</p>
          <a
            href="https://www.facebook.com/caveinstallation"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2"
          >
            <ExternalLink size={16} />
            View Facebook Page
          </a>
        </div>
      </div>
    </section>
  )
}
