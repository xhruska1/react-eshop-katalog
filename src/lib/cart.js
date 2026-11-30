// Čistá logika košíku – žádný React, takže se dá snadno testovat.
// Košík je pole { id, qty }.

export const FREE_SHIPPING_FROM = 1500
export const SHIPPING_PRICE = 99

/** Přidá kus do košíku, nikdy ne víc, než je skladem. */
export function addItem(cart, product, qty = 1) {
  if (product.stock <= 0) return cart
  const existing = cart.find((i) => i.id === product.id)
  if (!existing) return [...cart, { id: product.id, qty: Math.min(qty, product.stock) }]
  return cart.map((i) =>
    i.id === product.id ? { ...i, qty: Math.min(i.qty + qty, product.stock) } : i,
  )
}

/** Nastaví počet kusů; 0 nebo méně položku odebere. */
export function setQty(cart, product, qty) {
  if (qty <= 0) return removeItem(cart, product.id)
  return cart.map((i) => (i.id === product.id ? { ...i, qty: Math.min(qty, product.stock) } : i))
}

export function removeItem(cart, id) {
  return cart.filter((i) => i.id !== id)
}

/** Spočítá mezisoučet, ušetřenou částku, dopravu a celkovou cenu. */
export function cartTotals(cart, products) {
  const byId = new Map(products.map((p) => [p.id, p]))
  let subtotal = 0
  let saved = 0
  let count = 0
  for (const { id, qty } of cart) {
    const p = byId.get(id)
    if (!p) continue
    subtotal += p.price * qty
    if (p.oldPrice) saved += (p.oldPrice - p.price) * qty
    count += qty
  }
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_PRICE
  return {
    count,
    subtotal,
    saved,
    shipping,
    total: subtotal + shipping,
    missingForFree: Math.max(0, FREE_SHIPPING_FROM - subtotal),
  }
}

/** Vyfiltruje a seřadí produkty podle nastavení v katalogu. */
export function filterProducts(products, { query = '', category = 'vse', inStock = false, onlyIds = null, sort = 'doporucene' }) {
  const q = query.trim().toLocaleLowerCase('cs')
  const list = products.filter(
    (p) =>
      (category === 'vse' || p.category === category) &&
      (!inStock || p.stock > 0) &&
      (!onlyIds || onlyIds.includes(p.id)) &&
      (!q || `${p.name} ${p.notes} ${p.description}`.toLocaleLowerCase('cs').includes(q)),
  )
  const sorters = {
    doporucene: (a, b) => (b.stock > 0) - (a.stock > 0) || b.reviews - a.reviews,
    'cena-asc': (a, b) => a.price - b.price,
    'cena-desc': (a, b) => b.price - a.price,
    hodnoceni: (a, b) => b.rating - a.rating,
  }
  return [...list].sort(sorters[sort] ?? sorters.doporucene)
}

export const formatCZK = (n) => new Intl.NumberFormat('cs-CZ').format(n) + ' Kč'
