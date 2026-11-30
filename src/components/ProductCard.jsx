import ProductArt from './ProductArt.jsx'
import Stars from './Stars.jsx'
import { formatCZK } from '../lib/cart.js'

export default function ProductCard({ product: p, liked, onToggleLike, onOpen, onAdd }) {
  const soldOut = p.stock === 0
  const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0
  return (
    <article className={`card ${soldOut ? 'is-soldout' : ''}`}>
      <button className="card-media" onClick={() => onOpen(p)} aria-label={`Detail: ${p.name}`}>
        <ProductArt shape={p.shape} color={p.color} />
        <div className="badges">
          {p.isNew && <span className="badge badge-new">Novinka</span>}
          {discount > 0 && <span className="badge badge-sale">−{discount} %</span>}
          {soldOut && <span className="badge badge-out">Vyprodáno</span>}
        </div>
      </button>
      <button
        className={`like ${liked ? 'is-liked' : ''}`}
        onClick={() => onToggleLike(p.id)}
        aria-pressed={liked}
        aria-label={liked ? 'Odebrat z oblíbených' : 'Přidat do oblíbených'}
      >
        {liked ? '♥' : '♡'}
      </button>
      <div className="card-body">
        <h3>
          <button className="link" onClick={() => onOpen(p)}>{p.name}</button>
        </h3>
        <p className="notes">{p.notes}</p>
        <Stars rating={p.rating} reviews={p.reviews} />
        <div className="card-foot">
          <div className="price">
            {formatCZK(p.price)}
            {p.oldPrice && <s>{formatCZK(p.oldPrice)}</s>}
          </div>
          <button className="btn btn-small" disabled={soldOut} onClick={() => onAdd(p)}>
            {soldOut ? 'Vyprodáno' : 'Do košíku'}
          </button>
        </div>
        {!soldOut && p.stock <= 5 && <p className="low">Poslední {p.stock} ks skladem</p>}
      </div>
    </article>
  )
}
