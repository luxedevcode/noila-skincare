import { useState } from 'react'
import {
  ArrowRight,
  Play,
  ShieldCheck,
  Droplets,
  Heart,
  Star,
  CheckCircle2,
} from 'lucide-react'
import Navbar from './components/Navbar.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import { SearchModal, FilmModal } from './components/Overlays.jsx'
import Footer from './components/Footer.jsx'
import {
  CATEGORIES,
  PRODUCTS,
  KEY_ACTIVES,
  REVIEWS,
  JOURNAL_ARTICLES,
  PRESS_MARKS,
  FILTER_TABS,
} from './data/products.js'

const BEST_SELLERS = PRODUCTS.slice(0, 4)

function StarRow() {
  return (
    <div className="prod-rating" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} size={13} fill="#B90504" color="#B90504" />
      ))}
    </div>
  )
}

export default function App() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [cart, setCart] = useState([
    { ...PRODUCTS[1], qty: 1 },
    { ...PRODUCTS[2], qty: 1 },
  ])
  const [cartOpen, setCartOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [filmOpen, setFilmOpen] = useState(false)
  const [toast, setToast] = useState(null)

  const showToast = (msg) => {
    setToast(msg)
    window.clearTimeout(window.__noilaToast)
    window.__noilaToast = window.setTimeout(() => setToast(null), 2600)
  }

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id)
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i,
        )
      }
      return [...prev, { ...product, qty: 1 }]
    })
    showToast(`Added ${product.name} to bag`)
  }

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0),
    )
  }

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((i) => i.id !== id))
  }

  const handleCheckout = () => {
    setCart([])
    setCartOpen(false)
    showToast('Order placed — thank you for choosing NOILA')
  }

  const totalCount = cart.reduce((sum, i) => sum + i.qty, 0)
  const visibleProducts =
    activeFilter === 'All'
      ? BEST_SELLERS
      : PRODUCTS.filter((p) => p.category === activeFilter)

  const handleCategoryClick = (filter) => {
    setActiveFilter(filter)
    document.getElementById('bestsellers')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <Navbar
        cartCount={totalCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
      />

      {/* ---------- HERO ---------- */}
      <section className="hero">
        <img
          className="hero-bg"
          src="/assets/hero-bottle.jpg"
          alt="NOILA Ruby Renewal Serum"
        />
        <div className="hero-scrim" />

        {/* Mobile Framed 3D Hero Card */}
        <div className="hero-mobile-card">
          <img src="/assets/hero-mobile.jpg" alt="NOILA Ruby Renewal Serum" />
          <div className="hero-pill-tag">
            <span className="tag-dot" />
            Bestseller
          </div>
          <div className="hero-float-price">
            Ruby Serum <strong>$96</strong>
          </div>
        </div>

        <div className="container hero-inner">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-line" />
              Clinical Botanicals
            </div>
            <h1 className="hero-title">
              Hydrate. Restore.
              <br />
              <em>Glow Naturally.</em>
            </h1>
            <p className="hero-sub">
              Clinical-grade ruby botanical skincare formulated to calm,
              replenish, and illuminate every skin barrier from dusk to dawn.
            </p>
            <div className="hero-ctas">
              <a className="btn-primary" href="#bestsellers">
                Shop Collection <ArrowRight size={15} />
              </a>
              <button
                className="btn-watch"
                onClick={() => setFilmOpen(true)}
              >
                <span className="play-circle">
                  <Play size={14} fill="#990100" color="#990100" />
                </span>
                Watch Film
              </button>
            </div>
            <div className="hero-trust">
              <div className="trust-item">
                <ShieldCheck size={17} strokeWidth={1.8} />
                <span>Derm Tested</span>
              </div>
              <div className="trust-item">
                <Droplets size={17} strokeWidth={1.8} />
                <span>Clean Actives</span>
              </div>
              <div className="trust-item">
                <Heart size={17} strokeWidth={1.8} />
                <span>Cruelty Free</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- PRESS STRIP ---------- */}
      <div className="press-strip">
        <div className="press-inner">
          <span className="press-label">As Featured In</span>
          {PRESS_MARKS.map((mark) => (
            <span className="press-name" key={mark}>
              {mark}
            </span>
          ))}
        </div>
      </div>

      {/* ---------- SHOP BY CATEGORY ---------- */}
      <section className="section" id="shop">
        <div className="container">
          <div className="cat-container">
            <div className="section-head">
              <h2 className="section-title">Shop By Category</h2>
              <a className="view-link" href="#bestsellers">
                View All <ArrowRight size={14} />
              </a>
            </div>
            <div className="cat-grid">
              {CATEGORIES.map((cat) => (
                <button
                  className="cat-card"
                  key={cat.id}
                  onClick={() => handleCategoryClick(cat.filter)}
                >
                  <div className="cat-img-wrap">
                    <img src={cat.image} alt={cat.name} />
                  </div>
                  <div className="cat-body">
                    <div className="cat-name">{cat.name}</div>
                    <div className="cat-meta">{cat.count}</div>
                    <span className="cat-cta">
                      Shop Now <ArrowRight size={12} />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- THE EVENING RITUAL ---------- */}
      <section className="section tight-top" id="ritual">
        <div className="container">
          <div className="ritual-card">
            <div className="ritual-media">
              <img
                src="/assets/evening-ritual.jpg"
                alt="The Evening Ritual Trio"
              />
            </div>
            <div className="ritual-copy">
              <div className="eyebrow" style={{ marginBottom: 12 }}>
                <span className="eyebrow-line" />
                Limited Edition
              </div>
              <h2 className="section-title">
                The Evening <em>Ritual</em>
              </h2>
              <div className="ritual-steps">
                <span>
                  <span className="step-num">01</span>Cleanse
                </span>
                <span>&middot;</span>
                <span>
                  <span className="step-num">02</span>Treat
                </span>
                <span>&middot;</span>
                <span>
                  <span className="step-num">03</span>Seal
                </span>
              </div>
              <p className="ritual-desc">
                Our complete three-step night regimen engineered to restore
                hydration, refine texture, and wake up luminous.
              </p>
              <div className="ritual-price-row">
                <span className="ritual-price">$185</span>
                <span className="ritual-old">$230</span>
                <span className="save-pill">Save 20%</span>
              </div>
              <button
                className="btn-primary"
                style={{ width: 'fit-content' }}
                onClick={() => addToCart(PRODUCTS[4])}
              >
                Shop The Set <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- BEST SELLERS ---------- */}
      <section className="section tight-top" id="bestsellers">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">Best Sellers</h2>
            <div className="filter-row">
              {FILTER_TABS.map((tab) => (
                <button
                  key={tab}
                  className={`pill ${activeFilter === tab ? 'active' : ''}`}
                  onClick={() => setActiveFilter(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="prod-grid">
            {visibleProducts.map((product) => (
              <article className="prod-card" key={product.id}>
                <span
                  className={`prod-badge ${product.badgeTone === 'dark' ? 'dark' : ''}`}
                >
                  {product.badge}
                </span>
                <div className="prod-img-box">
                  <img src={product.image} alt={product.name} />
                </div>
                <h3 className="prod-name">{product.name}</h3>
                <p className="prod-active">{product.subtitle}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
                  <StarRow />
                  <span className="rating-count">
                    ({product.reviews})
                  </span>
                </div>
                <div className="prod-bottom">
                  <span className="prod-price">${product.price}</span>
                  <span className="prod-size">{product.size}</span>
                </div>
                <button
                  className="add-btn"
                  onClick={() => addToCart(product)}
                >
                  Add to Bag
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CLINICAL RESULTS DARK BAND ---------- */}
      <section className="dark-band" id="science">
        <div className="dark-left">
          <div className="dark-eyebrow">Clinical Results</div>
          <h2 className="dark-title">
            Formulated Without <em>Compromise.</em>
          </h2>
          <p className="dark-sub">
            Independent 28-day clinical trials confirm visible improvements in
            barrier strength, luminosity, and smooth skin texture.
          </p>
          <div className="stats-row">
            <div className="stat-block">
              <div className="stat-num">96%</div>
              <div className="stat-label">Smoother Skin</div>
            </div>
            <div className="stat-block">
              <div className="stat-num">48H</div>
              <div className="stat-label">Hydration Lock</div>
            </div>
            <div className="stat-block">
              <div className="stat-num">0%</div>
              <div className="stat-label">Synthetic Fragrance</div>
            </div>
          </div>
          <a className="btn-strong" href="#actives">
            Explore Science <ArrowRight size={15} />
          </a>
        </div>
        <div className="dark-right">
          <img src="/assets/clinical-swirl.jpg" alt="Clinical Serum Texture" />
        </div>
      </section>

      {/* ---------- KEY ACTIVES ---------- */}
      <section className="section" id="actives">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">Key Clinical Actives</h2>
            <a className="view-link" href="#journal">
              Full Ingredient Index <ArrowRight size={14} />
            </a>
          </div>
          <div className="actives-grid">
            {KEY_ACTIVES.map((active) => (
              <div className="active-card" key={active.id}>
                <div className={`swatch ${active.swatch}`} aria-hidden="true" />
                <div>
                  <span className="pct-pill">{active.pill}</span>
                  <h3 className="active-name">{active.name}</h3>
                  <p className="active-desc">{active.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- VOICES OF NOILA & JOURNAL ---------- */}
      <section className="section tight-top" id="journal">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">
              Voices of <em>NOILA</em>
            </h2>
            <a className="view-link" href="#bestsellers">
              Shop Favorites <ArrowRight size={14} />
            </a>
          </div>
          <div className="review-grid">
            {REVIEWS.map((r) => (
              <article className="review-card" key={r.id}>
                <StarRow />
                <p className="review-quote">&ldquo;{r.quote}&rdquo;</p>
                <div className="reviewer">{r.name}</div>
                <div className="reviewer-tag">
                  Verified Buyer &middot; {r.product}
                </div>
              </article>
            ))}
          </div>

          <div className="section-head">
            <h2 className="section-title">The NOILA Journal</h2>
            <a className="view-link" href="#journal">
              All Articles <ArrowRight size={14} />
            </a>
          </div>
          <div className="journal-grid">
            {JOURNAL_ARTICLES.map((post) => (
              <article className="journal-card" key={post.id}>
                <div className="journal-img-wrap">
                  <img src={post.image} alt={post.title} />
                </div>
                <div className="journal-body">
                  <div className="journal-tag">
                    {post.tag} &middot; {post.readTime}
                  </div>
                  <h3 className="journal-title">{post.title}</h3>
                  <span className="read-more">
                    Read Article <ArrowRight size={12} />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer onSubscribe={() => showToast('Subscribed to the NOILA Journal')} />

      {/* ---------- INTERACTIVE DRAWERS & MODALS ---------- */}
      <CartDrawer
        isOpen={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateQty}
        onRemove={removeFromCart}
        onCheckout={handleCheckout}
      />
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onAdd={addToCart}
      />
      <FilmModal isOpen={filmOpen} onClose={() => setFilmOpen(false)} />

      {toast && (
        <div className="toast" role="status">
          <CheckCircle2 size={16} color="#B90504" />
          {toast}
        </div>
      )}
    </>
  )
}
