import { useEffect, useRef, useState } from 'react'
import ProductArt from './ProductArt.jsx'
import Stars from './Stars.jsx'
import { CATEGORIES } from '../data/products.js'
import { formatCZK } from '../lib/cart.js'

export default function ProductModal({ product: p, onClose, onAdd }) {
  const [qty, setQty] = useState(1)
  const closeRef = useRef(null)

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const soldOut = p.stock === 0
  const category = CATEGORIES.find((c) => c.id === p.category)?.name

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} className="close" onClick={onClose} aria-label="Zavřít">×</button>
        <div className="modal-media" style={{ background: `${p.color}33` }}>
          <ProductArt shape={p.shape} color={p.color} size="lg" />
        </div>
        <div className="modal-body">
          <p className="eyebrow">{category} · {p.size}</p>
          <h2 id="modal-title">{p.name}</h2>
          <Stars rating={p.rating} reviews={p.reviews} />
          <p className="desc">{p.description}</p>
          <p className="notes-line"><b>Složení / tóny:</b> {p.notes}</p>
          <div className="price price-lg">
            {formatCZK(p.price)}
            {p.oldPrice && <s>{formatCZK(p.oldPrice)}</s>}
          </div>
          <p className={soldOut ? 'stock out' : 'stock'}>
            {soldOut ? 'Momentálně vyprodáno' : p.stock <= 5 ? `Skladem posledních ${p.stock} ks` : 'Skladem'}
          </p>
          {!soldOut && (
            <div className="buy">
              <div className="qty" aria-label="Počet kusů">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Ubrat">−</button>
                <span aria-live="polite">{qty}</span>
                <button onClick={() => setQty((q) => Math.min(p.stock, q + 1))} aria-label="Přidat">+</button>
              </div>
              <button className="btn" onClick={() => { onAdd(p, qty); onClose() }}>
                Přidat do košíku · {formatCZK(p.price * qty)}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
