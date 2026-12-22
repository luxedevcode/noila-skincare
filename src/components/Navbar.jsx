import { useEffect, useState } from 'react'
import { Search, User, ShoppingBag, Menu, X, ArrowRight } from 'lucide-react'

const LINKS = [
  { label: 'Shop', href: '#shop' },
  { label: 'Ritual', href: '#ritual' },
  { label: 'Science', href: '#science' },
  { label: 'Journal', href: '#journal' },
  { label: 'About', href: '#about' },
]

export default function Navbar({ cartCount, onOpenCart, onOpenSearch }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <div className="announcement">
        Complimentary Sample Trio on Orders Over $75
      </div>

      <div className={`nav-outer ${scrolled ? 'scrolled' : ''}`}>
        <nav className="navbar" aria-label="Primary Navigation">
          <div className="nav-left">
            <a href="#" className="brand-wordmark">
              NOILA<span>.</span>
            </a>
            <span className="nav-divider" aria-hidden="true" />
          </div>

          <div className="nav-links">
            {LINKS.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>

          <div className="nav-actions">
            <button
              className="icon-btn"
              onClick={onOpenSearch}
              aria-label="Search products"
            >
              <Search size={19} strokeWidth={1.6} />
            </button>
            <button
              className="icon-btn"
              onClick={() => {}}
              aria-label="Account"
            >
              <User size={19} strokeWidth={1.6} />
            </button>
            <button
              className="icon-btn"
              onClick={onOpenCart}
              aria-label="Shopping bag"
            >
              <ShoppingBag size={19} strokeWidth={1.6} />
              {cartCount > 0 && <span className="bag-badge">{cartCount}</span>}
            </button>
            <button
              className="icon-btn menu-toggle"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div className="mobile-menu">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
                <ArrowRight size={15} color="#990100" />
              </a>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
