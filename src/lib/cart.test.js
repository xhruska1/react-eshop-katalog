import { describe, expect, it } from 'vitest'
import { addItem, cartTotals, filterProducts, removeItem, setQty, FREE_SHIPPING_FROM, SHIPPING_PRICE } from './cart.js'

const A = { id: 1, name: 'Krém', price: 400, oldPrice: 500, stock: 3, rating: 4, reviews: 10, category: 'plet', notes: '', description: '' }
const B = { id: 2, name: 'Svíčka', price: 1200, oldPrice: null, stock: 0, rating: 5, reviews: 5, category: 'domov', notes: 'les', description: '' }
const C = { id: 3, name: 'Parfém', price: 900, oldPrice: null, stock: 10, rating: 3, reviews: 50, category: 'parfemy', notes: '', description: '' }
const all = [A, B, C]

describe('košík', () => {
  it('přidá novou položku a u existující zvýší počet', () => {
    let cart = addItem([], A)
    cart = addItem(cart, A)
    expect(cart).toEqual([{ id: 1, qty: 2 }])
  })

  it('nepřidá víc kusů, než je skladem', () => {
    const cart = addItem([], A, 10)
    expect(cart[0].qty).toBe(3)
  })

  it('vyprodané zboží do košíku nepřidá', () => {
    expect(addItem([], B)).toEqual([])
  })

  it('nastavení počtu na 0 položku odebere', () => {
    const cart = setQty([{ id: 1, qty: 2 }], A, 0)
    expect(cart).toEqual([])
    expect(removeItem([{ id: 3, qty: 1 }], 3)).toEqual([])
  })

  it('počítá dopravu, dokud se nedosáhne hranice pro dopravu zdarma', () => {
    const t = cartTotals([{ id: 1, qty: 1 }], all)
    expect(t.subtotal).toBe(400)
    expect(t.shipping).toBe(SHIPPING_PRICE)
    expect(t.missingForFree).toBe(FREE_SHIPPING_FROM - 400)
    expect(t.saved).toBe(100)
  })

  it('od hranice je doprava zdarma a prázdný košík nic nestojí', () => {
    const t = cartTotals([{ id: 3, qty: 2 }], all)
    expect(t.shipping).toBe(0)
    expect(t.total).toBe(1800)
    expect(cartTotals([], all).total).toBe(0)
  })
})

describe('katalog', () => {
  it('filtruje podle kategorie, skladu a hledaného textu', () => {
    expect(filterProducts(all, { category: 'plet' }).map((p) => p.id)).toEqual([1])
    expect(filterProducts(all, { inStock: true }).map((p) => p.id)).not.toContain(2)
    expect(filterProducts(all, { query: 'LES' }).map((p) => p.id)).toEqual([2])
  })

  it('řadí podle ceny', () => {
    expect(filterProducts(all, { sort: 'cena-asc' }).map((p) => p.id)).toEqual([1, 3, 2])
    expect(filterProducts(all, { sort: 'cena-desc' }).map((p) => p.id)).toEqual([2, 3, 1])
  })
})
