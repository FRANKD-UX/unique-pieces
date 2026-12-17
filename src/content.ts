export const media = (file: string) => `${import.meta.env.BASE_URL}media/${file}`
export const whatsapp = 'https://wa.me/27681842755'
export const whatsappNumber = '+27 68 184 2755'
export const instagram = 'https://www.instagram.com/unique_pieces23/'
export const tiktok = 'https://www.tiktok.com/@unique_pieces23'

export const collection = [
  { file: 'refentse', title: 'Refentse', format: 'Reel cover', alt: 'Rainbow REFENTSE lettering on a black rug', width: 361, height: 640, position: '50% 55%' },
  { file: 'portrait', title: 'Tufted portrait', format: 'Reel cover', alt: 'Expressive portrait rug tufted in warm brown, red and cream yarn', width: 360, height: 640, position: '50% 47%' },
  { file: 'blue-logo', title: 'Blue logo rug', format: 'Photograph', alt: 'Pale blue logo rug with a circular grid motif laid out on grass', width: 485, height: 640, position: '50% 59%' },
  { file: 'akhisu', title: 'Akhisu', format: 'Reel cover', alt: 'Kamo holding a red rug with pink Akhisu lettering', width: 360, height: 640, position: '50% 45%' },
  { file: 'chloe-photo', title: 'Chloe', format: 'Photograph', alt: 'Hot-pink heart rug with black CHLOE lettering and two pale pink hearts on a tiled floor', width: 480, height: 640, position: '50% 45%' },
  { file: 'heart-on-location', title: 'Heart rug on location', format: 'Photograph', alt: 'Red heart rug reading “will you buy me a custom rug” on an outdoor platform above the city', width: 516, height: 640, position: '50% 82%' },
  { file: 'portrait-in-progress', title: 'Portrait in progress', format: 'Reel cover', alt: 'A hand rests on a portrait rug in progress with a brown beard and red lips', width: 360, height: 640, position: '50% 74%' },
  { file: 'corporate', title: 'Corporate logo rug', format: 'Photograph', alt: 'Cream corporate rug with a geometric blue and grey logo', width: 480, height: 640, position: '50% 33%' },
]

export const priceRows = [
  { size: 'small', count: '3', label: 'Small (3 colours)', dimensions: '50 × 60 cm', amount: 115000 },
  { size: 'small', count: '4+', label: 'Small (4+ colours)', dimensions: '50 × 60 cm', amount: 180000 },
  { size: 'medium', label: 'Medium', dimensions: '70 × 80 cm', amount: 280000 },
  { size: 'large', label: 'Large', dimensions: '100 × 110 cm', amount: 380000 },
  { size: 'portrait', label: 'Self portrait', dimensions: 'Confirm dimensions', amount: 480000 },
]

export const sizes = [
  { id: 'small', label: 'Small · 50 × 60 cm' },
  { id: 'medium', label: 'Medium · 70 × 80 cm' },
  { id: 'large', label: 'Large · 100 × 110 cm' },
  { id: 'portrait', label: 'Self portrait · confirm dimensions' },
  { id: 'bespoke', label: 'Bespoke / wall art' },
]
export const designTypes = ['Name / text', 'Logo', 'Character / artwork', 'Self portrait', 'Other / bespoke']

export function estimateFor(design: string, size: string, count: string) {
  if (!design || design === 'Other / bespoke' || (design === 'Self portrait') !== (size === 'portrait')) return null
  return priceRows.find(row => row.size === size && (row.count === undefined || row.count === count))?.amount ?? null
}

const randFormat = new Intl.NumberFormat('en-ZA', {
  style: 'currency', currency: 'ZAR', minimumFractionDigits: 0, maximumFractionDigits: 2,
})
export const money = (cents: number) => randFormat.format(cents / 100)
