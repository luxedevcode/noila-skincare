import { useState } from 'react'
import { Search, X, Plus } from 'lucide-react'
import { PRODUCTS } from '../data/products.js'

export function SearchModal({ isOpen, onClose, onAdd }) {
  const [query, setQuery] = useState('')
  if (!isOpen) return null

  const trimmed = query.trim().toLowerCase()
  const matches = trimmed
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.subtitle.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed),
      )
    : PRODUCTS

  return (
    <>
      <div className="backdrop" onClick={onClose} />
      <div className="modal-card" role="dialog" aria-label="Search NOILA">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 500 }}>
            Search Formulas
          </h3>
          <button className="icon-btn" onClick={onClose} aria-label="Close search">
            <X size={20} />
          </button>
        </div>

        <div className="search-input-wrap">
          <Search size={18} color="#990100" />
          <input
            autoFocus
            type="text"
            placeholder="Search serums, cleansers, ceramides..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button onClick={() => setQuery('')} aria-label="Clear search">
              <X size={16} />
            </button>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {matches.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'rgba(0,0,0,0.5)', padding: '24px 0', fontSize: 14 }}>
              No formulas found for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            matches.map((p) => (
              <div className="search-result" key={p.id}>
                <img src={p.image} alt={p.name} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: 16 }}>{p.name}</div>
                  <div style={{ fontSize: 12, color: 'rgba(0,0,0,0.55)' }}>
                    {p.subtitle} &middot; ${p.price}
                  </div>
                </div>
                <button
                  className="pill active"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
                  onClick={() => {
                    onAdd(p)
                    onClose()
                  }}
                >
                  <Plus size={13} /> Add
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  )
}

export function FilmModal({ isOpen, onClose }) {
  if (!isOpen) return null
  return (
    <>
      <div className="backdrop" onClick={onClose} />
      <div
        className="modal-card"
        style={{ padding: 0, overflow: 'hidden', background: '#000', color: '#FBFBFB', width: 'min(760px, calc(100% - 32px))' }}
        role="dialog"
        aria-label="NOILA Campaign Film"
      >
        <div style={{ position: 'relative', aspectRatio: '16 / 9' }}>
          <img
            src="/assets/clinical-swirl.jpg"
            alt="NOILA Campaign Film"
            style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.72 }}
          />
          <button
            onClick={onClose}
            aria-label="Close film modal"
            style={{
              position: 'absolute',
              top: 16,
              right: 16,
              width: 38,
              height: 38,
              borderRadius: '9999px',
              background: 'rgba(0,0,0,0.65)',
              color: '#FBFBFB',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={18} />
          </button>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 32,
              textAlign: 'center',
              background: 'linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.65) 100%)',
            }}
          >
            <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#B90504', fontWeight: 600, marginBottom: 10 }}>
              Brand Film &middot; 2026
            </div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 34, fontWeight: 500, marginBottom: 10 }}>
              Clinical Calm. <em style={{ fontStyle: 'italic' }}>Ruby Radiance.</em>
            </h3>
            <p style={{ maxWidth: 420, fontSize: 13, color: 'rgba(251,251,251,0.78)' }}>
              Cold-pressed hibiscus antioxidants formulated in small batches for overnight barrier restoration.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
