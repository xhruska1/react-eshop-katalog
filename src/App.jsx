import { useCallback, useMemo, useRef, useState } from 'react'
import { CATEGORIES, products } from './data/products.js'
import { addItem, cartTotals, filterProducts, FREE_SHIPPING_FROM, formatCZK, removeItem, setQty } from './lib/cart.js'
import useLocalStorage from './hooks/useLocalStorage.js'
import ProductCard from './components/ProductCard.jsx'
import ProductModal from './components/ProductModal.jsx'
import CartDrawer from './components/CartDrawer.jsx'

const plural = (n) => (n === 1 ? 'produkt' : n >= 2 && n <= 4 ? 'produkty' : 'produktů')

export default function App() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('vse')
  const [sort, setSort] = useState('doporucene')
  const [inStock, setInStock] = useState(false)
  const [onlyLiked, setOnlyLiked] = useState(false)
  const [cart, setCart] = useLocalStorage('kapka-kosik', [])
  const [liked, setLiked] = useLocalStorage('kapka-oblibene', [])
  const [detail, setDetail] = useState(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const toastTimer = useRef(null)

  const visible = useMemo(
    () => filterProducts(products, { query, category, inStock, sort, onlyIds: onlyLiked ? liked : null }),
    [query, category, inStock, sort, onlyLiked, liked],
  )
  const totals = cartTotals(cart, products)

  const showToast = (text) => {
    setToast(text)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(null), 2400)
  }
  const add = (p, qty = 1) => {
    setCart((c) => addItem(c, p, qty))
    showToast(`${p.name} je v košíku`)
  }
  const toggleLike = (id) => setLiked((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]))
  const closeDetail = useCallback(() => setDetail(null), [])
  const closeCart = useCallback(() => setCartOpen(false), [])
  const resetFilters = () => {
    setQuery('')
    setCategory('vse')
    setInStock(false)
    setOnlyLiked(false)
  }

  return (
    <>
      <div className="topbar">
        Doprava zdarma od {formatCZK(FREE_SHIPPING_FROM)}<span> · Fiktivní obchod – ukázkový projekt, nic se neprodává</span>
      </div>

      <header className="header">
        <div className="wrap header-row">
          <a className="logo" href="./" aria-label="Kapka – domů">Kapka<span>.</span></a>
          <label className="search">
            <span className="sr">Hledat</span>
            <input type="search" placeholder="Hledat vůni, krém, svíčku…" value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
          <div className="header-actions">
            <button className={`icon-btn ${onlyLiked ? 'is-on' : ''}`} onClick={() => setOnlyLiked((v) => !v)} aria-pressed={onlyLiked}>
              ♥ <span className="hide-sm">Oblíbené</span> {liked.length > 0 && <em>{liked.length}</em>}
            </button>
            <button className="icon-btn cart-btn" onClick={() => setCartOpen(true)}>
              🛍 <span className="hide-sm">Košík</span> {totals.count > 0 && <em>{totals.count}</em>}
            </button>
          </div>
        </div>
      </header>

      <main className="wrap">
        <section className="hero">
          <p className="eyebrow">Zimní kolekce</p>
          <h1>Vůně, které zahřejí</h1>
          <p>Parfémy, péče o pleť a svíčky na dlouhé večery. Vyberte si a my vám to pošleme do dvou dnů.</p>
        </section>

        <section className="toolbar" aria-label="Filtry">
          <div className="chips" role="tablist" aria-label="Kategorie">
            {[{ id: 'vse', name: 'Vše' }, ...CATEGORIES].map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={category === c.id}
                className={`chip ${category === c.id ? 'is-on' : ''}`}
                onClick={() => setCategory(c.id)}
              >
                {c.name}
              </button>
            ))}
          </div>
          <div className="toolbar-right">
            <label className="check">
              <input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} /> Jen skladem
            </label>
            <label className="select">
              <span className="sr">Řazení</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="doporucene">Doporučené</option>
                <option value="cena-asc">Od nejlevnějšího</option>
                <option value="cena-desc">Od nejdražšího</option>
                <option value="hodnoceni">Nejlépe hodnocené</option>
              </select>
            </label>
          </div>
        </section>

        <p className="count">
          {visible.length} {plural(visible.length)}
          {onlyLiked && ' v oblíbených'}
        </p>

        {visible.length === 0 ? (
          <div className="empty big">
            <p>{onlyLiked && liked.length === 0 ? 'Zatím nemáte žádné oblíbené produkty. Přidáte je srdíčkem.' : 'Nic jsme nenašli. Zkuste jiné slovo nebo zrušte filtry.'}</p>
            <button className="btn btn-ghost" onClick={resetFilters}>Zobrazit vše</button>
          </div>
        ) : (
          <section className="grid">
            {visible.map((p) => (
              <ProductCard key={p.id} product={p} liked={liked.includes(p.id)} onToggleLike={toggleLike} onOpen={setDetail} onAdd={add} />
            ))}
          </section>
        )}
      </main>

      <footer className="footer wrap">
        <p>Kapka je <b>fiktivní obchod</b> – ukázkový frontendový projekt v Reactu. Produkty, ceny ani objednávky nejsou skutečné.</p>
        <p>
          Aleš Hruška · <a href="https://github.com/xhruska1/react-eshop-katalog">zdrojový kód</a> ·{' '}
          <a href="https://xhruska1.github.io">xhruska1.github.io</a>
        </p>
      </footer>

      {detail && <ProductModal product={detail} onClose={closeDetail} onAdd={add} />}
      <CartDrawer
        open={cartOpen}
        cart={cart}
        products={products}
        onClose={closeCart}
        onQty={(p, q) => setCart((c) => setQty(c, p, q))}
        onRemove={(id) => setCart((c) => removeItem(c, id))}
        onCheckout={() => showToast('Tohle je ukázkový obchod – objednávka se neodesílá 🙂')}
      />
      <div className={`toast ${toast ? 'is-on' : ''}`} role="status" aria-live="polite">
        {toast}
      </div>
    </>
  )
}
