# Kapka – ukázkový e-shop v Reactu

Frontend malého e-shopu s kosmetikou a vůněmi, který jsem si udělal, abych si vyzkoušel React na něčem, co vypadá jako skutečná práce: katalog, filtry, detail produktu a košík. Obchod je **fiktivní** – produkty, ceny ani objednávky nejsou skutečné.

**Živá ukázka: [xhruska1.github.io/react-eshop-katalog](https://xhruska1.github.io/react-eshop-katalog/)**

![Katalog](docs/screenshot.png)

## Co umí

- **Katalog** v mřížce, která se přizpůsobí šířce (4 / 3 / 2 sloupce na mobilu).
- **Vyhledávání** v názvu, popisu i složení, **filtr podle kategorie**, „jen skladem“ a **řazení** (cena, hodnocení).
- **Detail produktu** v modálním okně – výběr počtu kusů, zavírání klávesou Esc.
- **Košík** ve vysouvacím panelu: změna počtu kusů (nejvýš kolik je skladem), mezisoučet, ušetřená částka, doprava a **ukazatel, kolik zbývá do dopravy zdarma**.
- **Oblíbené** produkty (srdíčko) a filtr jen na oblíbené.
- Košík i oblíbené se **pamatují v prohlížeči** (localStorage).
- Štítky Novinka / sleva / vyprodáno, upozornění na poslední kusy, ilustrace obalů kreslené v SVG.
- Přístupnost: ovládání klávesnicí, popisky pro čtečky, respektuje „omezit animace“.

![Košík](docs/kosik.png)

## Technologie

React 19 · Vite · čisté CSS (bez knihoven) · Vitest · GitHub Actions + GitHub Pages

## Struktura

| Soubor | Účel |
|---|---|
| `src/App.jsx` | stav aplikace (filtry, košík, oblíbené) a rozložení stránky |
| `src/components/` | `ProductCard`, `ProductModal`, `CartDrawer`, `Stars`, `ProductArt` (SVG obaly) |
| `src/lib/cart.js` | čistá logika košíku a filtrování – oddělená od Reactu, aby šla testovat |
| `src/lib/cart.test.js` | testy košíku a katalogu (Vitest) |
| `src/hooks/useLocalStorage.js` | vlastní hook pro ukládání do prohlížeče |
| `src/data/products.js` | vymyšlený sortiment |

## Spuštění

```bash
npm install
npm run dev     # vývojový server na http://localhost:5173
npm test        # testy
npm run build   # produkční build do dist/
```

Každý push do `main` spustí v GitHub Actions testy, build a nasazení na GitHub Pages.
