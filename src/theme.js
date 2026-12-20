// Accent colors visitors can pick. Keep these in sync with the [data-accent] blocks in index.css.
// "core" / "ring" / "deep" color the 3D model in the hero.
export const accents = [
  { id: 'blue', label: 'Blue', swatch: '#2f81f7', core: '#2f81f7', ring: '#79c0ff', deep: '#0b3d91' },
  { id: 'emerald', label: 'Emerald', swatch: '#10b981', core: '#10b981', ring: '#6ee7b7', deep: '#064e3b' },
  { id: 'gold', label: 'Gold', swatch: '#d4a72c', core: '#d4a72c', ring: '#f2cc60', deep: '#5c4300' },
  { id: 'teal', label: 'Teal', swatch: '#14b8a6', core: '#14b8a6', ring: '#5eead4', deep: '#134e4a' },
]

export const getAccent = (id) => accents.find((a) => a.id === id) || accents[0]
