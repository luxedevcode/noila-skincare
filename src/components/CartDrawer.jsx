import { X, Plus, Minus, Trash2, CheckCircle2, ArrowRight } from 'lucide-react'

const FREE_GIFT_THRESHOLD = 75

export default function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onCheckout,
}) {
  if (!isOpen) return null

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0)
  const remaining = Math.max(0, FREE_GIFT_THRESHOLD - subtotal)
  const progress = Math.min(100, (subtotal / FREE_GIFT_THRESHOLD) * 100)

  return (
    <>
      <div className="backdrop" onClick={onClose} />
      <aside className="cart-drawer" role="dialog" aria-label="Shopping Bag">
        <div className="cart-head">
          <h3 className="cart-title">Your Bag ({items.reduce((s, i) => s + i.qty, 0)})</h3>
          <button className="icon-btn" onClick={onClose} aria-label="Close bag">
            <X size={20} />
          </button>
        </div>

        <div className="free-ship-bar">
          {remaining > 0 ? (
            <>Add <strong>${remaining}</strong> more for your complimentary sample trio.</>
          ) : (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#990100', fontWeight: 500 }}>
              <CheckCircle2 size={15} /> Complimentary sample trio unlocked!
            </span>
          )}
          <div className="ship-track">
            <div className="ship-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="cart-body">
          {items.length === 0 ? (
            <div className="cart-empty">
              Your bag is currently empty.<br />
              Explore our ruby botanical formulations.
            </div>
          ) : (
            items.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div className="cart-item-info">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-sub">{item.size} &middot; ${item.price}</div>
                  <div className="cart-item-controls">
                    <div className="qty-box">
                      <button
                        onClick={() => onUpdateQty(item.id, -1)}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={13} />
                      </button>
                      <span>{item.qty}</span>
                      <button
                        onClick={() => onUpdateQty(item.id, 1)}
                        aria-label="Increase quantity"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <strong style={{ color: '#990100', fontSize: 14 }}>
                        ${item.price * item.qty}
                      </strong>
                      <button
                        onClick={() => onRemove(item.id)}
                        aria-label={`Remove ${item.name}`}
                        style={{ color: 'rgba(0,0,0,0.45)' }}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-foot">
            <div className="cart-subtotal">
              <span>Subtotal</span>
              <strong>${subtotal}</strong>
            </div>
            <button className="btn-primary full" onClick={onCheckout}>
              Proceed to Checkout <ArrowRight size={15} />
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
