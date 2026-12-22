import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'

const FOOTER_COLS = [
  {
    title: 'Shop',
    links: ['Best Sellers', 'Serums & Oils', 'Moisturizers', 'Cleansers', 'Gift Sets'],
  },
  {
    title: 'Discover',
    links: ['Our Philosophy', 'Ingredient Index', 'Clinical Results', 'The NOILA Journal', 'Sustainability'],
  },
  {
    title: 'Support',
    links: ['Contact Us', 'Shipping & Returns', 'Track Your Order', 'Skin Consultation', 'FAQ'],
  },
  {
    title: 'Legal',
    links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Accessibility'],
  },
]

export default function Footer({ onSubscribe }) {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim() || !email.includes('@')) return
    setSubmitted(true)
    onSubscribe?.(email.trim())
    setEmail('')
  }

  return (
    <footer className="footer" id="about">
      <div className="container">
        <div className="footer-top">
          <div>
            <h3 className="nl-title">Join the Inner Circle</h3>
            <p className="nl-sub">
              Early access to botanical formulations, clinical insights, and private offers.
            </p>
          </div>

          {submitted ? (
            <div className="nl-success">
              <CheckCircle2 size={16} color="#B90504" />
              Welcome to NOILA. Check your inbox.
            </div>
          ) : (
            <form className="nl-form" onSubmit={handleSubmit}>
              <input
                type="email"
                required
                className="nl-input"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="nl-btn">
                Subscribe
              </button>
            </form>
          )}
        </div>

        <div className="footer-cols">
          {FOOTER_COLS.map((col) => (
            <div className="f-col" key={col.title}>
              <h4>{col.title}</h4>
              {col.links.map((label) => (
                <a href="#shop" key={label}>
                  {label}
                </a>
              ))}
            </div>
          ))}
        </div>

        <div className="footer-brand-row">
          <div className="footer-wordmark">
            NOILA<span>.</span>
          </div>
          <p className="copyright">
            &copy; 2026 NOILA Clinical Botanicals. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
