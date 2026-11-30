import { useEffect } from 'react'
import ProductArt from './ProductArt.jsx'
import { cartTotals, formatCZK, FREE_SHIPPING_FROM } from '../lib/cart.js'

export default function CartDrawer({ open, cart, products, onClose, onQty, onRemove, onCheckout }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const t = cartTotals(cart, products)
  const byId = new Map(products.map((p) => [p.id, p]))
  const progress = Math.min(100, (t.subtotal / FREE_SHIPPING_FROM) * 100)

  return (
    <>
      <div className={`scrim ${open ? 'is-open' : ''}`} onClick={onClose} />
      <aside className={`drawer ${open ? 'is-open' : ''}`} aria-hidden={!open} aria-label="Košík">
        <header className="drawer-head">
          <h2>Košík {t.count > 0 && <span>({t.count})</span>}</h2>
          <button className="close" onClick={onClose} aria-label="Zavřít košík">×</button>
        </header>

        {cart.length === 0 ? (
          <div className="empty">
            <p>Košík je zatím prázdný.</p>
            <button className="btn btn-ghost" onClick={onClose}>Pokračovat v nákupu</button>
          </div>
        ) : (
          <>
            <div className="ship">
              <p>
                {t.missingForFree > 0
                  ? <>Do dopravy zdarma zbývá <b>{formatCZK(t.missingForFree)}</b></>
                  : <>Máte <b>dopravu zdarma</b> 🎉</>}
              </p>
              <div className="ship-bar"><span style={{ width: `${progress}%` }} /></div>
            </div>

            <ul className="lines">
              {cart.map(({ id, qty }) => {
                const p = byId.get(id)
                if (!p) return null
                return (
                  <li key={id} className="line">
                    <div className="line-art" style={{ background: `${p.color}33` }}>
                      <ProductArt shape={p.shape} color={p.color} size="sm" />
                    </div>
                    <div className="line-info">
                      <b>{p.name}</b>
                      <span>{p.size} · {formatCZK(p.price)}</span>
                      <div className="qty qty-sm">
                        <button onClick={() => onQty(p, qty - 1)} aria-label={`Ubrat ${p.name}`}>−</button>
                        <span>{qty}</span>
                        <button onClick={() => onQty(p, qty + 1)} disabled={qty >= p.stock} aria-label={`Přidat ${p.name}`}>+</button>
                      </div>
                    </div>
                    <div className="line-end">
                      <b>{formatCZK(p.price * qty)}</b>
                      <button className="link small" onClick={() => onRemove(id)}>Odebrat</button>
                    </div>
                  </li>
                )
              })}
            </ul>

            <dl className="sum">
              <div><dt>Mezisoučet</dt><dd>{formatCZK(t.subtotal)}</dd></div>
              {t.saved > 0 && <div className="saved"><dt>Ušetříte</dt><dd>−{formatCZK(t.saved)}</dd></div>}
              <div><dt>Doprava</dt><dd>{t.shipping ? formatCZK(t.shipping) : 'zdarma'}</dd></div>
              <div className="total"><dt>Celkem</dt><dd>{formatCZK(t.total)}</dd></div>
            </dl>
            <button className="btn btn-block" onClick={onCheckout}>Pokračovat k pokladně</button>
          </>
        )}
      </aside>
    </>
  )
}
