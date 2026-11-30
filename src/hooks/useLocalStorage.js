import { useEffect, useState } from 'react'

/** useState, který si hodnotu pamatuje v localStorage (košík, oblíbené). */
export default function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw ? JSON.parse(raw) : initial
    } catch {
      return initial
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* např. anonymní okno – aplikace funguje i bez uložení */
    }
  }, [key, value])
  return [value, setValue]
}
