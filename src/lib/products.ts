export interface Product {
  sku: string
  slug: string
  name: string
  shortName: string
  category: 'Outerwear' | 'Knitwear' | 'Fleece' | 'Tees' | 'Accessories'
  description: string
  fabric: string
  embellishment: string
  sizes: string
  price: number
  image: string
  featured?: boolean
  isBestseller?: boolean
}

export const PRODUCTS: Product[] = [
  { sku: 'VJ', slug: 'seasons-varsity-jacket', name: 'Varsity Jacket', shortName: 'Varsity Jacket', category: 'Outerwear', description: 'The statement piece. Melton wool-blend body, genuine leather sleeves, ribbed collar, cuffs, and hem. Quilted lining, snap front. Fully customized with chenille letter or crest and embroidered patches.', fabric: 'Melton wool-blend body, leather sleeves, rib collar/cuffs/hem, quilted lining', embellishment: 'Chenille letter/crest, embroidered patches', sizes: 'S–XXL', price: 1200, image: '/images/featured-varsity-jacket.png', isBestseller: true },
  { sku: 'CJ', slug: 'seasons-cotton-jacket', name: 'Cotton Jacket', shortName: 'Cotton Jacket', category: 'Outerwear', description: 'A clean, utilitarian silhouette. Cotton twill coach/chore jacket with snap front and full lining. Embroidered crest at chest.', fabric: 'Cotton twill, snap front, lined', embellishment: 'Embroidered crest', sizes: 'S–XXL', price: 300, image: '/images/collection-jackets.png' },
  { sku: 'RG', slug: 'seasons-rugby-shirt', name: 'Rugby Shirt', shortName: 'Rugby Shirt', category: 'Knitwear', description: 'Heavyweight 12-gauge cotton knit with contrast twill collar and hidden placket. Built to last. Embroidered chest crest.', fabric: 'Heavyweight cotton knit (12 gauge), contrast twill collar, hidden placket', embellishment: 'Embroidered chest crest', sizes: 'S–XXL', price: 180, image: '/images/collection-apparel.png' },
  { sku: 'SW', slug: 'seasons-sweater', name: 'Crewneck Sweater', shortName: 'Sweater', category: 'Knitwear', description: 'Cotton/merino-blend knit crewneck with ribbed trims. Jacquard crest or embroidery at chest. The kind of sweater you keep.', fabric: 'Cotton/merino-blend knit crew, ribbed trims', embellishment: 'Jacquard crest or embroidery', sizes: 'S–XXL', price: 240, image: '/images/collection-apparel.png' },
  { sku: 'CN1', slug: 'seasons-crewneck-sweatshirt', name: 'Crewneck Sweatshirt', shortName: 'Crewneck', category: 'Fleece', description: 'Our core fleece crewneck. 14–16 oz USA fleece with ribbed trims and embroidered crest. The everyday standard.', fabric: '14–16 oz fleece crewneck, ribbed trims', embellishment: 'Embroidered crest', sizes: 'S–XXL', price: 150, image: '/images/featured-fleece-hoodie.png', isBestseller: true, featured: true },
  { sku: 'CN2', slug: 'seasons-french-terry-crewneck', name: 'French Terry Crewneck', shortName: 'French Terry Crew', category: 'Fleece', description: 'An alternate texture. French terry crewneck with vintage wash. Chenille or embroidered crest — softer feel, same standard.', fabric: 'French terry crewneck, vintage wash', embellishment: 'Chenille or embroidered crest', sizes: 'S–XXL', price: 150, image: '/images/featured-fleece-hoodie.png' },
  { sku: 'HD1', slug: 'seasons-pullover-hoodie', name: 'Pullover Hoodie', shortName: 'Hoodie', category: 'Fleece', description: 'Heavyweight fleece pullover with lined hood and kangaroo pocket. Embroidered crest. The essential Seasons hoodie.', fabric: 'Heavyweight fleece pullover, lined hood, kangaroo pocket', embellishment: 'Embroidered crest', sizes: 'S–XXL', price: 180, image: '/images/featured-fleece-hoodie.png', featured: true, isBestseller: true },
  { sku: 'HD2', slug: 'seasons-full-zip-hoodie', name: 'Full-Zip Hoodie', shortName: 'Full-Zip', category: 'Fleece', description: 'Heavyweight fleece full-zip with metal zipper and embroidered crest. Versatile, structured, built to layer.', fabric: 'Heavyweight fleece full-zip, metal zipper', embellishment: 'Embroidered crest', sizes: 'S–XXL', price: 180, image: '/images/featured-game-day-fleece.png', featured: true },
  { sku: 'TS1', slug: 'seasons-heavyweight-tee', name: 'Heavyweight T-Shirt', shortName: 'Heavyweight Tee', category: 'Tees', description: '6.5–7 oz heavyweight cotton jersey, garment washed. Embroidered or screen-printed crest. The T-shirt that earns its place.', fabric: '6.5–7 oz heavyweight cotton jersey, garment washed', embellishment: 'Embroidered or screen-printed crest', sizes: 'S–XXL', price: 60, image: '/images/collection-event-tees.png', featured: true, isBestseller: true },
  { sku: 'TS2', slug: 'seasons-graphic-tee', name: 'Graphic T-Shirt', shortName: 'Graphic Tee', category: 'Tees', description: 'Midweight cotton jersey with screen-printed graphic. The event tee elevated.', fabric: 'Midweight cotton jersey', embellishment: 'Screen-printed graphic', sizes: 'S–XXL', price: 60, image: '/images/collection-event-tees-new.png' },
  { sku: 'LS1', slug: 'seasons-longsleeve', name: 'Long Sleeve', shortName: 'Long Sleeve', category: 'Tees', description: 'Heavyweight cotton jersey long sleeve. Embroidered or printed crest. A clean layer that works under or over.', fabric: 'Heavyweight cotton jersey long sleeve', embellishment: 'Embroidered or printed crest', sizes: 'S–XXL', price: 116, image: '/images/collection-event-tees.png' },
  { sku: 'LS2', slug: 'seasons-thermal-longsleeve', name: 'Thermal Long Sleeve', shortName: 'Thermal Longsleeve', category: 'Tees', description: 'Waffle/thermal knit long sleeve with embroidered crest. Texture. Weight. Warmth.', fabric: 'Waffle/thermal knit long sleeve', embellishment: 'Embroidered crest', sizes: 'S–XXL', price: 116, image: '/images/collection-apparel.png' },
  { sku: 'SP1', slug: 'seasons-jogger', name: 'Fleece Jogger', shortName: 'Jogger', category: 'Fleece', description: 'Heavyweight fleece jogger with elastic waist, drawcord, and ribbed cuffs. Embroidered crest. For the locker room and beyond.', fabric: 'Heavyweight fleece jogger, elastic waist with drawcord, rib cuffs', embellishment: 'Embroidered small crest', sizes: 'S–XXL', price: 150, image: '/images/collection-apparel.png' },
  { sku: 'SP2', slug: 'seasons-straight-leg-pant', name: 'Straight-Leg Fleece Pant', shortName: 'Fleece Pant', category: 'Fleece', description: 'Heavyweight fleece straight-leg with open hem. A clean, wide silhouette.', fabric: 'Heavyweight fleece straight-leg, open hem', embellishment: 'Embroidered small crest', sizes: 'S–XXL', price: 150, image: '/images/collection-apparel.png' },
  { sku: 'BN1', slug: 'seasons-beanie', name: 'Cuffed Beanie', shortName: 'Beanie', category: 'Accessories', description: 'Rib-knit cuff beanie in wool/acrylic blend. Woven label or embroidered patch.', fabric: 'Rib-knit cuff beanie, wool/acrylic blend', embellishment: 'Woven label or embroidered patch', sizes: 'One size', price: 48, image: '/images/collection-socks.png', isBestseller: true, featured: true },
  { sku: 'BN2', slug: 'seasons-pom-beanie', name: 'Pom Beanie', shortName: 'Pom Beanie', category: 'Accessories', description: 'Slouch or pom knit beanie in wool blend. Woven label or embroidered patch.', fabric: 'Slouch or pom knit beanie, wool blend', embellishment: 'Woven label or embroidered patch', sizes: 'One size', price: 48, image: '/images/collection-socks.png' },
  { sku: 'CAP', slug: 'seasons-cap', name: 'Wool-Blend Cap', shortName: 'Cap', category: 'Accessories', description: 'Wool-blend 6-panel cap with leather or metal strap. Embroidered crest. Classic structure, Seasons quality.', fabric: 'Wool-blend 6-panel cap, leather or metal strap', embellishment: 'Embroidered crest', sizes: 'One size', price: 64, image: '/images/built-for-schools.png', featured: true, isBestseller: true },
  { sku: 'TOTE', slug: 'seasons-tote', name: 'Canvas Tote', shortName: 'Canvas Tote', category: 'Accessories', description: 'Heavy canvas tote with reinforced handles. Screen print or embroidery. Carries your season.', fabric: 'Heavy canvas tote, reinforced handles', embellishment: 'Screen print or embroidery', sizes: 'One size', price: 50, image: '/images/built-for-schools.png' },
  { sku: 'SOX', slug: 'seasons-socks', name: 'Crew Socks', shortName: 'Socks', category: 'Accessories', description: 'Cotton/nylon knit crew sock with knit-in jacquard logo. The Seasons sock program.', fabric: 'Cotton/nylon knit crew sock, jacquard logo', embellishment: 'Knit-in logo', sizes: 'One size', price: 32, image: '/images/featured-knee-high-sock.png', featured: true },
  { sku: 'PON', slug: 'seasons-rain-poncho', name: 'Rain Poncho', shortName: 'Rain Poncho', category: 'Outerwear', description: 'Coated nylon or PU rain poncho with hood and snap sides. Screen-printed or heat-applied crest. For the ones who stay.', fabric: 'Coated nylon or PU, hood, snap sides', embellishment: 'Screen-printed or heat-applied crest', sizes: 'One size', price: 96, image: '/images/collection-jackets.png' },
  { sku: 'DUF', slug: 'seasons-duffel', name: 'Gym Duffel', shortName: 'Duffel', category: 'Accessories', description: 'A proper gym bag. Durable, structured, Seasons-branded. Built for game days and practice days.', fabric: 'Premium duffel construction', embellishment: 'Embroidered or screen-printed crest', sizes: 'One size', price: 140, image: '/images/built-for-schools.png' },
]

export const CATEGORIES = ['All', 'Outerwear', 'Knitwear', 'Fleece', 'Tees', 'Accessories'] as const
export type Category = typeof CATEGORIES[number]

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find(p => p.slug === slug)
}

export function getProductsByCategory(category: string): Product[] {
  if (category === 'All') return PRODUCTS
  return PRODUCTS.filter(p => p.category === category)
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter(p => p.featured)
}
