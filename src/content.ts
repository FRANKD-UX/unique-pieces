export const media = (file: string) => `${import.meta.env.BASE_URL}media/${file}`
export const whatsapp = 'https://wa.me/27681842755'
export const instagram = 'https://www.instagram.com/unique_pieces23/'
export const tiktok = 'https://www.tiktok.com/@unique_pieces23'

export const collection = [
  { file: 'refentse', title: 'Refentse', format: 'Reel cover', alt: 'Rainbow REFENTSE lettering on a black rug', width: 361, height: 640, position: '50% 55%' },
  { file: 'portrait', title: 'Tufted portrait', format: 'Reel cover', alt: 'Expressive portrait rug tufted in warm brown, red and cream yarn', width: 360, height: 640, position: '50% 53%' },
  { file: 'blue-logo', title: 'Blue logo rug', format: 'Photograph', alt: 'Pale blue logo rug with a circular grid motif laid out on grass', width: 485, height: 640, position: '50% 53%' },
  { file: 'akhisu', title: 'Akhisu', format: 'Reel cover', alt: 'Kamo holding a red rug with pink Akhisu lettering', width: 360, height: 640, position: '50% 49%' },
  { file: 'chloe-photo', title: 'Chloe', format: 'Photograph', alt: 'Hot-pink heart rug with black CHLOE lettering and two pale pink hearts on a tiled floor', width: 480, height: 640, position: '50% 51%' },
  { file: 'corporate', title: 'Corporate logo rug', format: 'Photograph', alt: 'Cream corporate rug with a geometric blue and grey logo', width: 480, height: 640, position: '50% 50%' },
]

export const priceRows = [
  { label: 'Small (3 colours)', dimensions: '50 × 60 cm', amount: 115000 },
  { label: 'Small (4+ colours)', dimensions: '50 × 60 cm', amount: 180000 },
  { label: 'Medium', dimensions: '70 × 80 cm', amount: 280000 },
  { label: 'Large', dimensions: '100 × 110 cm', amount: 380000 },
  { label: 'Self portrait', dimensions: 'Confirm dimensions', amount: 480000 },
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
  if (!design || !size || !count || size === 'bespoke' || design === 'Other / bespoke') return null
  if (design === 'Self portrait') return size === 'portrait' ? priceRows[4].amount : null
  if (size === 'medium') return priceRows[2].amount
  if (size === 'large') return priceRows[3].amount
  if (size === 'small' && count === '3') return priceRows[0].amount
  if (size === 'small' && count === '4+') return priceRows[1].amount
  return null
}

const randFormat = new Intl.NumberFormat('en-ZA', {
  style: 'currency', currency: 'ZAR', minimumFractionDigits: 0, maximumFractionDigits: 2,
})
export const money = (cents: number) => randFormat.format(cents / 100)
