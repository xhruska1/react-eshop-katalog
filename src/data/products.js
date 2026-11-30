// Fiktivní sortiment pro ukázkový obchod. Názvy i ceny jsou vymyšlené.
export const CATEGORIES = [
  { id: 'parfemy', name: 'Parfémy' },
  { id: 'plet', name: 'Péče o pleť' },
  { id: 'telo', name: 'Tělová péče' },
  { id: 'domov', name: 'Vůně do domova' },
]

export const products = [
  { id: 1, name: 'Ranní rosa', category: 'parfemy', price: 890, oldPrice: null, rating: 4.7, reviews: 128, stock: 14, isNew: false, shape: 'bottle', color: '#9fc5b8', size: '50 ml', notes: 'bergamot · zelený čaj · bílé pižmo', description: 'Svěží a lehká vůně na každý den. Začíná citrusy, pokračuje zeleným čajem a na kůži zůstane jemné pižmo.' },
  { id: 2, name: 'Noční zahrada', category: 'parfemy', price: 1090, oldPrice: 1290, rating: 4.8, reviews: 204, stock: 6, isNew: false, shape: 'bottle', color: '#5b4a7a', size: '50 ml', notes: 'jasmín · tuberóza · santal', description: 'Výrazná večerní vůně s bílými květy a teplým dřevitým závěrem.' },
  { id: 3, name: 'Slaný vítr', category: 'parfemy', price: 790, oldPrice: null, rating: 4.4, reviews: 61, stock: 0, isNew: false, shape: 'bottle', color: '#7fa7c9', size: '30 ml', notes: 'mořská sůl · šalvěj · vetiver', description: 'Vzdušná vůně, která připomíná procházku po pláži v září.' },
  { id: 4, name: 'Fíkový list', category: 'parfemy', price: 990, oldPrice: null, rating: 4.6, reviews: 37, stock: 22, isNew: true, shape: 'bottle', color: '#8aa36b', size: '50 ml', notes: 'fík · kokosové mléko · cedr', description: 'Zelená a krémová zároveň. Novinka letošní podzimní kolekce.' },
  { id: 5, name: 'Hydratační krém s aloe', category: 'plet', price: 420, oldPrice: null, rating: 4.5, reviews: 312, stock: 40, isNew: false, shape: 'jar', color: '#b9d8a8', size: '50 ml', notes: 'aloe vera · kyselina hyaluronová', description: 'Lehký denní krém pro normální a smíšenou pleť. Rychle se vstřebá a nemastí.' },
  { id: 6, name: 'Noční sérum s retinolem', category: 'plet', price: 690, oldPrice: 790, rating: 4.6, reviews: 98, stock: 9, isNew: false, shape: 'dropper', color: '#e2b17d', size: '30 ml', notes: 'retinol 0,3 % · skvalan', description: 'Sérum na noc, které pleť vyhlazuje a sjednocuje její tón. Vhodné pro začátečníky s retinolem.' },
  { id: 7, name: 'Čisticí pěna s okurkou', category: 'plet', price: 290, oldPrice: null, rating: 4.3, reviews: 75, stock: 31, isNew: false, shape: 'tube', color: '#a7d3c4', size: '150 ml', notes: 'okurka · panthenol', description: 'Jemná pěna na ranní i večerní čištění. Nevysušuje.' },
  { id: 8, name: 'Oční krém s kofeinem', category: 'plet', price: 480, oldPrice: null, rating: 4.1, reviews: 44, stock: 12, isNew: true, shape: 'tube', color: '#d6c2e6', size: '15 ml', notes: 'kofein · peptidy', description: 'Pro unavené oči po dlouhé noci u počítače. Chladivý aplikátor.' },
  { id: 9, name: 'Tělové máslo vanilka', category: 'telo', price: 390, oldPrice: null, rating: 4.9, reviews: 410, stock: 18, isNew: false, shape: 'jar', color: '#f0d9b5', size: '200 ml', notes: 'bambucké máslo · vanilka', description: 'Hustá výživná péče pro suchou pokožku. Voní jako čerstvě upečený koláč.' },
  { id: 10, name: 'Sprchový gel levandule', category: 'telo', price: 190, oldPrice: 230, rating: 4.4, reviews: 156, stock: 50, isNew: false, shape: 'tube', color: '#b8a9d9', size: '250 ml', notes: 'levandule · ovesné mléko', description: 'Zklidňující gel na večerní sprchu.' },
  { id: 11, name: 'Peeling s mořskou solí', category: 'telo', price: 340, oldPrice: null, rating: 4.5, reviews: 88, stock: 3, isNew: false, shape: 'jar', color: '#c9dfe8', size: '250 g', notes: 'mořská sůl · mandlový olej', description: 'Solný peeling, který pokožku obnoví a zanechá ji hebkou.' },
  { id: 12, name: 'Olej na ruce a nehty', category: 'telo', price: 250, oldPrice: null, rating: 4.2, reviews: 29, stock: 0, isNew: false, shape: 'dropper', color: '#e9c46a', size: '30 ml', notes: 'jojoba · vitamin E', description: 'Rychlá záchrana pro suché ruce v zimě.' },
  { id: 13, name: 'Svíčka Les po dešti', category: 'domov', price: 450, oldPrice: null, rating: 4.8, reviews: 143, stock: 11, isNew: false, shape: 'candle', color: '#6f8f72', size: '220 g · 45 h', notes: 'mech · borovice · mokrá zem', description: 'Sójová svíčka s bavlněným knotem. Vůně lesa hned po dešti.' },
  { id: 14, name: 'Difuzér Bílý čaj', category: 'domov', price: 590, oldPrice: 690, rating: 4.6, reviews: 67, stock: 8, isNew: false, shape: 'diffuser', color: '#e8e1d3', size: '100 ml', notes: 'bílý čaj · zázvor', description: 'Tyčinkový difuzér do obýváku. Vydrží zhruba 8 týdnů.' },
  { id: 15, name: 'Svíčka Skořicová kůra', category: 'domov', price: 420, oldPrice: null, rating: 4.7, reviews: 91, stock: 25, isNew: true, shape: 'candle', color: '#b5653f', size: '220 g · 45 h', notes: 'skořice · pomeranč · hřebíček', description: 'Vánoční klasika. Novinka zimní kolekce.' },
  { id: 16, name: 'Vonný sprej na textil', category: 'domov', price: 260, oldPrice: null, rating: 4.0, reviews: 22, stock: 17, isNew: false, shape: 'bottle', color: '#cfe3e0', size: '100 ml', notes: 'čisté prádlo · bavlna', description: 'Osvěží povlečení, závěsy i kabát.' },
]
