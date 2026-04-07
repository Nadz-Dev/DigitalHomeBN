// Digital Home BN — Category Page JS

const COLOUR_MAP = {
  // Neutrals
  'white': '#f5f5f3', 'cream': '#f0ead6', 'ivory': '#f8f4e3', 'beige': '#e8dcc8',
  'natural': '#c8a97e', 'natural linen': '#d4c4a0', 'natural pine': '#c8a97e',
  'natural ash': '#b8955a', 'warm grey': '#9e9589', 'mid grey': '#888580',
  'grey': '#888580', 'charcoal': '#4a4a4a', 'black': '#1a1a1a', 'matte black': '#2a2a2a',
  // Browns / Woods
  'walnut': '#5c3d2e', 'oak': '#a0722a', 'oak veneer': '#a0722a', 'teak': '#8b5e3c',
  'brown': '#7b4f2e', 'caramel': '#c47f3a', 'gold': '#c9a84c', 'brushed brass': '#c9a84c',
  'rose gold': '#c08060',
  // Blues
  'navy': '#1e2d4a', 'blue': '#4a6fa5', 'pastel blue': '#a8c4d8',
  // Greens
  'sage': '#8a9e7a', 'forest green': '#2d5a3d', 'olive': '#6b7c45', 'teal': '#2e7d82', 'green': '#4a7c59',
  // Pinks / Reds
  'blush': '#e8b4a0', 'blush pink': '#e8b4a0', 'dusty rose': '#d4a0a0', 'pink': '#f0b8c0',
  // Others
  'chrome': '#c0c0c0', 'black metal': '#2a2a2a', 'concrete grey': '#8a8a8a',
  'whitewash': '#e8e0d0', 'grey wash': '#b0aaa0',
  'cream bouclé': '#f0ead6', 'cream boucle': '#f0ead6', 'grey boucle': '#9e9589',
  'cream linen': '#f0ead6', 'beige linen': '#e8dcc8',
  '4 seater': '#a0722a', '6 seater': '#8b6520', '8 seater': '#7a5518',
  'white marble / brass': '#f0ede8', 'grey marble / black': '#a0a0a0',
};

function swatchColor(name) {
  return COLOUR_MAP[name.toLowerCase()] || '#c8b89a';
}

const CATEGORIES = {
  chairs: {
    name: 'Chairs',
    tagline: 'Sit back, relax, repeat.',
    subtitle: 'From accent chairs to dining seats — find your perfect fit.',
    hero: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=1600&q=80',
    products: [
      {
        name: 'Hana Accent Chair',
        price: 'BND $320',
        desc: 'A modern accent chair with soft linen upholstery and solid wood legs. Perfect for any living room corner.',
        photos: [
          'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800&q=80',
          'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80',
        ],
        variants: [
          { name: 'Warm Grey', img: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=300&q=80' },
          { name: 'Cream',     img: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=300&q=80' },
          { name: 'Sage',      img: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=300&q=80' },
          { name: 'Black',     img: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=300&q=80' },
        ]
      },
      {
        name: 'Mira Lounge Chair',
        price: 'BND $480',
        badge: 'New',
        desc: 'Deep boucle cushioning with a walnut base. Designed for long evenings and relaxed reading sessions.',
        photos: [
          'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80',
          'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=800&q=80',
        ],
        variants: [
          { name: 'Cream Boucle', img: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=300&q=80' },
          { name: 'Grey Boucle',  img: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=300&q=80' },
          { name: 'Caramel',      img: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=300&q=80' },
        ]
      },
      {
        name: 'Kota Dining Chair',
        price: 'BND $195',
        inStock: false,
        desc: 'Solid ash frame with a padded seat. Stackable and sturdy — available in multiple finishes to match your dining table.',
        photos: [
          'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=800&q=80',
          'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80',
        ],
        variants: [
          { name: 'Natural Ash', img: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=300&q=80' },
          { name: 'Walnut',      img: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=300&q=80' },
          { name: 'Black',       img: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=300&q=80' },
          { name: 'White',       img: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=300&q=80' },
        ]
      },
    ]
  },
  dining: {
    name: 'Dining Tables',
    tagline: 'Gather around.',
    subtitle: 'Solid dining tables built for every family size.',
    hero: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=1600&q=80',
    products: [
      {
        name: 'Kenji Dining Table',
        price: 'BND $1,650',
        badge: 'New',
        desc: 'Solid ash construction with a natural oiled finish. Available in 4, 6, and 8-seater configurations.',
        photos: [
          'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80',
          'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=800&q=80',
        ],
        variants: [
          { name: '4 Seater', img: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=300&q=80' },
          { name: '6 Seater', img: 'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=300&q=80' },
          { name: '8 Seater', img: 'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=300&q=80' },
        ]
      },
      {
        name: 'Halo Round Table',
        price: 'BND $980',
        desc: 'A round oak veneer table that seats 4 comfortably. No sharp corners — ideal for smaller dining spaces.',
        photos: [
          'https://images.unsplash.com/photo-1615876234886-fd9a39fda97f?w=800&q=80',
          'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=800&q=80',
        ],
        variants: [
          { name: 'Oak',   img: 'https://images.unsplash.com/photo-1615876234886-fd9a39fda97f?w=300&q=80' },
          { name: 'White', img: 'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=300&q=80' },
          { name: 'Black', img: 'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=300&q=80' },
        ]
      },
      {
        name: 'Finn Extendable Table',
        price: 'BND $1,450',
        desc: 'Extends from 4 to 8 seats with a smooth butterfly mechanism. Walnut veneer with a lacquered finish.',
        photos: [
          'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=800&q=80',
          'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80',
        ],
        variants: [
          { name: 'Walnut',  img: 'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=300&q=80' },
          { name: 'Natural', img: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=300&q=80' },
        ]
      },
    ]
  },
  bookshelves: {
    name: 'Bookshelves',
    tagline: 'Display what matters.',
    subtitle: 'Open shelving and closed cabinets for every wall.',
    hero: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=1600&q=80',
    products: [
      {
        name: 'Arco Open Shelf',
        price: 'BND $380',
        badge: 'New',
        desc: 'Five-tier open shelving in solid pine. Easy self-installation with included wall anchors.',
        photos: [
          'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800&q=80',
          'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800&q=80',
        ],
        variants: [
          { name: 'Natural Pine', img: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=300&q=80' },
          { name: 'White',        img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=300&q=80' },
          { name: 'Black',        img: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=300&q=80' },
        ]
      },
      {
        name: 'Grid Wall Unit',
        price: 'BND $520',
        desc: 'Modular grid shelving in MDF. Mix and match open and closed sections to suit your storage needs.',
        photos: [
          'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80',
          'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800&q=80',
        ],
        variants: [
          { name: 'White', img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=300&q=80' },
          { name: 'Oak',   img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=300&q=80' },
        ]
      },
      {
        name: 'Como Ladder Shelf',
        price: 'BND $240',
        desc: 'Lean-to ladder shelf in metal and pine. No wall fixings needed — a minimalist display for any room.',
        photos: [
          'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800&q=80',
          'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800&q=80',
        ],
        variants: [
          { name: 'Black Metal', img: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=300&q=80' },
          { name: 'Gold',        img: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=300&q=80' },
        ]
      },
    ]
  },
  'clothing-racks': {
    name: 'Clothing Racks',
    tagline: 'Style your space.',
    subtitle: 'Minimalist clothing racks that double as room features.',
    hero: 'images/clothing-rack-001.jpg',
    products: [
      {
        name: 'Rail Double Bar',
        price: 'BND $185',
        badge: 'New',
        desc: 'Double-hanging powder-coated steel rail. Holds up to 50kg. Ships flat and assembles in minutes.',
        photos: [
          'images/clothing-rack-001.jpg',
        ],
        variants: [
          { name: 'Bamboo', img: 'images/clothing-rack-001.jpg' },
        ]
      },
      {
        name: 'Arc Floor Rack',
        price: 'BND $210',
        desc: 'Curved freestanding rack with a lower shelf. A sculptural piece that fits beautifully in a bedroom.',
        photos: [
          'images/clothing-rack-002.jpg',
        ],
        variants: [
          { name: 'Natural', img: 'images/clothing-rack-002.jpg' },
        ]
      },
      {
        name: 'Open Wardrobe Unit',
        price: 'BND $480',
        desc: 'A full open wardrobe with hanging rail, shelves, and drawer. No doors — keeps your favourites on display.',
        photos: [
          'images/clothing-rack-003.jpg',
        ],
        variants: [
          { name: 'Natural', img: 'images/clothing-rack-003.jpg' },
        ]
      },
    ]
  },
  'office-chairs': {
    name: 'Office Chairs',
    tagline: 'Work smarter, sit better.',
    subtitle: 'Ergonomic office chairs for home and office.',
    hero: 'https://images.unsplash.com/photo-1589384267710-7a170981ca78?w=1600&q=80',
    products: [
      {
        name: 'Ergo Pro Chair',
        price: 'BND $420',
        badge: 'New',
        desc: 'Breathable mesh back with lumbar support, adjustable armrests, and tilt tension control. Built for full workdays.',
        photos: [
          'https://images.unsplash.com/photo-1589384267710-7a170981ca78?w=800&q=80',
          'https://images.unsplash.com/photo-1596079890744-c1a0462d0975?w=800&q=80',
        ],
        variants: [
          { name: 'Black', img: 'https://images.unsplash.com/photo-1589384267710-7a170981ca78?w=300&q=80' },
          { name: 'Grey',  img: 'https://images.unsplash.com/photo-1596079890744-c1a0462d0975?w=300&q=80' },
          { name: 'White', img: 'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=300&q=80' },
        ]
      },
      {
        name: 'Luna Task Chair',
        price: 'BND $290',
        desc: 'Padded fabric seat with height adjustment and 360° swivel. Compact profile — ideal for smaller home offices.',
        photos: [
          'https://images.unsplash.com/photo-1596079890744-c1a0462d0975?w=800&q=80',
          'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=800&q=80',
        ],
        variants: [
          { name: 'Mid Grey', img: 'https://images.unsplash.com/photo-1596079890744-c1a0462d0975?w=300&q=80' },
          { name: 'Navy',     img: 'https://images.unsplash.com/photo-1589384267710-7a170981ca78?w=300&q=80' },
          { name: 'Blush',    img: 'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=300&q=80' },
        ]
      },
      {
        name: 'Boss Executive Chair',
        price: 'BND $580',
        desc: 'High-back PU leather executive chair with headrest, armrests, and reclining mechanism. Commands the room.',
        photos: [
          'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=800&q=80',
          'https://images.unsplash.com/photo-1589384267710-7a170981ca78?w=800&q=80',
        ],
        variants: [
          { name: 'Black', img: 'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=300&q=80' },
          { name: 'Brown', img: 'https://images.unsplash.com/photo-1589384267710-7a170981ca78?w=300&q=80' },
        ]
      },
    ]
  },
  tatami: {
    name: 'Tatami & Lazy',
    tagline: 'Unwind, your way.',
    subtitle: 'Floor cushions, lazy sofas, and tatami mats for ultimate relaxation.',
    hero: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1600&q=80',
    products: [
      {
        name: 'Tatami Floor Sofa',
        price: 'BND $380',
        badge: 'New',
        desc: 'Low-profile floor sofa with a solid foam base and removable velvet cover. Seat up to 3 people at ground level.',
        photos: [
          'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80',
          'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80',
        ],
        variants: [
          { name: 'Forest Green', img: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=300&q=80' },
          { name: 'Cream',        img: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=300&q=80' },
          { name: 'Charcoal',     img: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=300&q=80' },
        ]
      },
      {
        name: 'Lazy Bean Bag',
        price: 'BND $195',
        desc: 'Oversized microfibre bean bag filled with EPS beads. Lightweight, washable cover. Available in 6 colours.',
        photos: [
          'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80',
          'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80',
        ],
        variants: [
          { name: 'Grey',  img: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=300&q=80' },
          { name: 'Navy',  img: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=300&q=80' },
          { name: 'Blush', img: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=300&q=80' },
          { name: 'Green', img: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=300&q=80' },
        ]
      },
      {
        name: 'Zaisu Floor Chair',
        price: 'BND $220',
        desc: 'Japanese-style legless floor chair with adjustable backrest. Perfect for gaming, reading, or meditation.',
        photos: [
          'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80',
          'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80',
        ],
        variants: [
          { name: 'Beige Linen', img: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=300&q=80' },
          { name: 'Black',       img: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=300&q=80' },
          { name: 'Brown',       img: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=300&q=80' },
        ]
      },
    ]
  },
  storage: {
    name: 'Storage',
    tagline: 'A place for everything.',
    subtitle: 'Smart storage solutions for every room.',
    hero: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1600&q=80',
    products: [
      {
        name: 'Cube Storage Unit',
        price: 'BND $320',
        badge: 'New',
        desc: 'Modular cube shelving in MDF. Mix open cubes with fabric inserts. Stack or arrange side-by-side.',
        photos: [
          'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80',
          'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800&q=80',
        ],
        variants: [
          { name: 'White', img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=300&q=80' },
          { name: 'Oak',   img: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=300&q=80' },
          { name: 'Black', img: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=300&q=80' },
        ]
      },
      {
        name: 'Entryway Cabinet',
        price: 'BND $480',
        desc: 'Two-door hallway cabinet with internal shelf and bottom drawer. Slim 30cm depth — fits any entryway.',
        photos: [
          'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80',
          'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80',
        ],
        variants: [
          { name: 'Oak Veneer', img: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=300&q=80' },
          { name: 'White',      img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=300&q=80' },
        ]
      },
      {
        name: 'Como Ladder Shelf',
        price: 'BND $240',
        desc: 'Lean-to ladder shelf in metal and pine. No wall fixings needed — a minimalist display for any room.',
        photos: [
          'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800&q=80',
          'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80',
        ],
        variants: [
          { name: 'Black Metal', img: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=300&q=80' },
          { name: 'Gold',        img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=300&q=80' },
        ]
      },
    ]
  },
  sale: {
    name: 'Sale',
    tagline: 'Big savings, real furniture.',
    subtitle: 'Up to 40% off selected items — while stocks last.',
    hero: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=1600&q=80',
    products: [
      {
        name: 'Lori Velvet Chair',
        price: 'BND $295',
        originalPrice: 'BND $395',
        badge: 'Sale',
        desc: 'Forest green velvet accent chair with solid oak legs. Was BND $395 — limited stock remaining.',
        photos: [
          'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800&q=80',
          'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=800&q=80',
        ],
        variants: [
          { name: 'Forest Green', img: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=300&q=80' },
          { name: 'Dusty Rose',   img: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=300&q=80' },
        ]
      },
      {
        name: 'Maren Pendant Light',
        price: 'BND $320',
        originalPrice: 'BND $480',
        badge: 'Sale',
        desc: 'Sculptural brushed brass pendant with an adjustable cord. Perfect over a dining table or kitchen island.',
        photos: [
          'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=800&q=80',
          'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=800&q=80',
        ],
        variants: [
          { name: 'Brushed Brass', img: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=300&q=80' },
          { name: 'Matte Black',   img: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=300&q=80' },
        ]
      },
      {
        name: 'Clay Bar Table',
        price: 'BND $780',
        originalPrice: 'BND $960',
        badge: 'Sale',
        desc: 'Concrete-top high dining table with solid steel base. An industrial statement piece for any home.',
        photos: [
          'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=800&q=80',
          'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80',
        ],
        variants: [
          { name: 'Concrete Grey', img: 'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=300&q=80' },
        ]
      },
    ]
  },
  'bed-frames': {
    name: 'Bed Frames',
    tagline: 'Sleep in style.',
    subtitle: 'Solid bed frames built for comfort and lasting quality.',
    hero: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1600&q=80',
    products: [
      {
        name: 'Nora Platform Bed',
        price: 'BND $980',
        badge: 'New',
        desc: 'Low-profile platform bed in oak veneer. Clean lines, no box spring needed. Available in Queen and King.',
        photos: [
          'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80',
          'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80',
        ],
        variants: [
          { name: 'Oak',   img: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=300&q=80' },
          { name: 'Walnut', img: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=300&q=80' },
          { name: 'White', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&q=80' },
        ]
      },
      {
        name: 'Lumi Upholstered Bed',
        price: 'BND $1,150',
        desc: 'Padded headboard in soft linen fabric with solid wood slats. A cosy, hotel-style centrepiece for any bedroom.',
        photos: [
          'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80',
          'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80',
        ],
        variants: [
          { name: 'Cream Linen', img: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=300&q=80' },
          { name: 'Warm Grey',   img: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=300&q=80' },
        ]
      },
      {
        name: 'Ryo Storage Bed',
        price: 'BND $1,280',
        desc: 'Bed frame with built-in drawer storage underneath. Maximise your bedroom space without sacrificing style.',
        photos: [
          'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80',
          'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80',
        ],
        variants: [
          { name: 'White', img: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=300&q=80' },
          { name: 'Oak',   img: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=300&q=80' },
        ]
      },
    ]
  },
  'living-room': {
    name: 'Living Room',
    tagline: 'The heart of your home.',
    subtitle: 'Sofas, chairs, tables and more — curated for comfortable living.',
    hero: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1600&q=80',
    sections: [
      {
        name: 'Seating',
        products: [
          {
            name: 'Aura Linen Sofa',
            price: 'BND 2,450',
            badge: 'Best Seller',
            desc: 'Three-seater sofa in natural linen with solid oak legs. Removable, washable cushion covers in four colourways.',
            photos: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80', 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80'],
            variants: [
              { name: 'Natural Linen', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&q=80' },
              { name: 'Warm Grey', img: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=300&q=80' },
              { name: 'Sage', img: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=300&q=80' },
            ]
          },
          {
            name: 'Rumi Accent Chair',
            price: 'BND 1,350',
            badge: 'New',
            desc: 'High-back accent chair in bouclé fabric with walnut legs. A sculptural statement for any living room.',
            photos: ['https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800&q=80', 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80'],
            variants: [
              { name: 'Cream Bouclé', img: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=300&q=80' },
              { name: 'Charcoal', img: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=300&q=80' },
            ]
          },
          {
            name: 'Nami Chaise Lounge',
            price: 'BND 1,780',
            badge: 'New',
            desc: 'Wide chaise lounge in performance velvet. Solid pine frame, double-layered foam seating. Left or right-hand configuration.',
            photos: ['https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80', 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800&q=80'],
            variants: [
              { name: 'Ivory', img: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=300&q=80' },
              { name: 'Dusty Rose', img: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=300&q=80' },
              { name: 'Forest Green', img: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=300&q=80' },
            ]
          },
        ]
      },
      {
        name: 'Tables',
        products: [
          {
            name: 'Nara Side Table',
            price: 'BND 680',
            desc: 'Solid walnut side table with a hairpin leg base. Compact footprint — pairs perfectly with any sofa or armchair.',
            photos: ['https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80', 'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=800&q=80'],
            variants: [
              { name: 'Walnut', img: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=300&q=80' },
              { name: 'Oak', img: 'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=300&q=80' },
            ]
          },
          {
            name: 'Tama Coffee Table',
            price: 'BND 890',
            desc: 'Round coffee table in oiled oak veneer with a lower shelf. 90cm diameter — ideal for 3 to 4-seat sofa settings.',
            photos: ['https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=800&q=80', 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80'],
            variants: [
              { name: 'Oak', img: 'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=300&q=80' },
              { name: 'Walnut', img: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=300&q=80' },
            ]
          },
          {
            name: 'Mori Accent Table',
            price: 'BND 480',
            desc: 'Sculptural marble-top accent table on a brass frame. A striking focal point for any corner.',
            photos: ['https://images.unsplash.com/photo-1615876234886-fd9a39fda97f?w=800&q=80', 'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=800&q=80'],
            variants: [
              { name: 'White Marble / Brass', img: 'https://images.unsplash.com/photo-1615876234886-fd9a39fda97f?w=300&q=80' },
              { name: 'Grey Marble / Black', img: 'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=300&q=80' },
            ]
          },
        ]
      },
      {
        name: 'Shelving & Storage',
        products: [
          {
            name: 'Arco Display Shelf',
            price: 'BND 380',
            badge: 'New',
            desc: 'Five-tier open shelving in solid pine. Easy self-installation with included wall anchors.',
            photos: ['https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800&q=80', 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80'],
            variants: [
              { name: 'Natural Pine', img: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=300&q=80' },
              { name: 'White', img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=300&q=80' },
              { name: 'Black', img: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=300&q=80' },
            ]
          },
          {
            name: 'Cube Storage Unit',
            price: 'BND 320',
            desc: 'Modular cube shelving in MDF. Mix open cubes with fabric inserts. Stack or arrange side-by-side.',
            photos: ['https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80', 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800&q=80'],
            variants: [
              { name: 'White', img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=300&q=80' },
              { name: 'Oak', img: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=300&q=80' },
            ]
          },
          {
            name: 'Como Ladder Shelf',
            price: 'BND 240',
            desc: 'Lean-to ladder shelf in metal and pine. No wall fixings needed — a minimalist display for any room.',
            photos: ['https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800&q=80', 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80'],
            variants: [
              { name: 'Black Metal', img: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=300&q=80' },
              { name: 'Gold', img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=300&q=80' },
            ]
          },
        ]
      },
    ]
  },
  bedroom: {
    name: 'Bedroom',
    tagline: 'Your personal retreat.',
    subtitle: 'Everything you need for a calm, beautiful bedroom.',
    hero: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1600&q=80',
    sections: [
      {
        name: 'Beds',
        products: [
          {
            name: 'Nora Platform Bed',
            price: 'BND 980',
            badge: 'New',
            desc: 'Low-profile platform bed in oak veneer. Clean lines, no box spring needed. Available in Queen and King.',
            photos: ['https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80', 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80'],
            variants: [
              { name: 'Oak', img: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=300&q=80' },
              { name: 'Walnut', img: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=300&q=80' },
              { name: 'White', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&q=80' },
            ]
          },
          {
            name: 'Lumi Upholstered Bed',
            price: 'BND 1,150',
            desc: 'Padded headboard in soft linen fabric with solid wood slats. A cosy, hotel-style centrepiece for any bedroom.',
            photos: ['https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80', 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80'],
            variants: [
              { name: 'Cream Linen', img: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=300&q=80' },
              { name: 'Warm Grey', img: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=300&q=80' },
            ]
          },
          {
            name: 'Ryo Storage Bed',
            price: 'BND 1,280',
            desc: 'Bed frame with built-in drawer storage underneath. Maximise your bedroom space without sacrificing style.',
            photos: ['https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80', 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80'],
            variants: [
              { name: 'White', img: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=300&q=80' },
              { name: 'Oak', img: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=300&q=80' },
            ]
          },
        ]
      },
      {
        name: 'Storage & Wardrobes',
        products: [
          {
            name: 'Cube Storage Unit',
            price: 'BND 320',
            desc: 'Modular cube shelving in MDF. Mix open cubes with fabric inserts. Stack or arrange side-by-side.',
            photos: ['https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80', 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800&q=80'],
            variants: [
              { name: 'White', img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=300&q=80' },
              { name: 'Oak', img: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=300&q=80' },
            ]
          },
          {
            name: 'Open Wardrobe Unit',
            price: 'BND 480',
            desc: 'A full open wardrobe with hanging rail, shelves, and drawer. No doors — keeps your favourites on display.',
            photos: ['images/clothing-rack-003.jpg'],
            variants: [
              { name: 'Natural', img: 'images/clothing-rack-003.jpg' },
            ]
          },
          {
            name: 'Entryway Cabinet',
            price: 'BND 480',
            desc: 'Two-door hallway cabinet with internal shelf and bottom drawer. Slim 30cm depth — fits any entryway.',
            photos: ['https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80', 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80'],
            variants: [
              { name: 'Oak Veneer', img: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=300&q=80' },
              { name: 'White', img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=300&q=80' },
            ]
          },
        ]
      },
      {
        name: 'Clothing Racks',
        products: [
          {
            name: 'Rail Double Bar',
            price: 'BND 185',
            badge: 'New',
            desc: 'Double-hanging powder-coated steel rail. Holds up to 50kg. Ships flat and assembles in minutes.',
            photos: ['images/clothing-rack-001.jpg'],
            variants: [
              { name: 'Bamboo', img: 'images/clothing-rack-001.jpg' },
            ]
          },
          {
            name: 'Arc Floor Rack',
            price: 'BND 210',
            desc: 'Curved freestanding rack with a lower shelf. A sculptural piece that fits beautifully in a bedroom.',
            photos: ['images/clothing-rack-002.jpg'],
            variants: [
              { name: 'Natural', img: 'images/clothing-rack-002.jpg' },
            ]
          },
          {
            name: 'Open Wardrobe Unit',
            price: 'BND 480',
            desc: 'A full open wardrobe with hanging rail, shelves, and drawer. No doors — keeps your favourites on display.',
            photos: ['images/clothing-rack-003.jpg'],
            variants: [
              { name: 'Natural', img: 'images/clothing-rack-003.jpg' },
            ]
          },
        ]
      },
    ]
  },
  'dining-room': {
    name: 'Dining Room',
    tagline: 'Gather around.',
    subtitle: 'Dining tables, chairs and storage — made for every meal.',
    hero: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=1600&q=80',
    sections: [
      {
        name: 'Dining Tables',
        products: [
          {
            name: 'Kenji Dining Table',
            price: 'BND 1,650',
            badge: 'New',
            desc: 'Solid ash construction with a natural oiled finish. Available in 4, 6, and 8-seater configurations.',
            photos: ['https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80', 'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=800&q=80'],
            variants: [
              { name: '4 Seater', img: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=300&q=80' },
              { name: '6 Seater', img: 'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=300&q=80' },
              { name: '8 Seater', img: 'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=300&q=80' },
            ]
          },
          {
            name: 'Halo Round Table',
            price: 'BND 980',
            desc: 'A round oak veneer table that seats 4 comfortably. No sharp corners — ideal for smaller dining spaces.',
            photos: ['https://images.unsplash.com/photo-1615876234886-fd9a39fda97f?w=800&q=80', 'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=800&q=80'],
            variants: [
              { name: 'Oak', img: 'https://images.unsplash.com/photo-1615876234886-fd9a39fda97f?w=300&q=80' },
              { name: 'Walnut', img: 'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=300&q=80' },
            ]
          },
          {
            name: 'Clay Bar Table',
            price: 'BND 780',
            desc: 'Concrete-top high dining table with solid steel base. An industrial statement piece for any home.',
            photos: ['https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=800&q=80', 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80'],
            variants: [
              { name: 'Concrete Grey', img: 'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=300&q=80' },
            ]
          },
        ]
      },
      {
        name: 'Dining Chairs',
        products: [
          {
            name: 'Kota Dining Chair',
            price: 'BND 195',
            badge: 'Best Seller',
            desc: 'Solid ash frame with a padded seat. Stackable and sturdy — available in multiple finishes to match your dining table.',
            photos: ['https://images.unsplash.com/photo-1592078615290-033ee584e267?w=800&q=80', 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80'],
            variants: [
              { name: 'Natural Ash', img: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=300&q=80' },
              { name: 'Walnut', img: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=300&q=80' },
              { name: 'Black', img: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=300&q=80' },
            ]
          },
          {
            name: 'Hana Accent Chair',
            price: 'BND 320',
            desc: 'A modern accent chair with soft linen upholstery and solid wood legs. Works equally well at a dining table.',
            photos: ['https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800&q=80', 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80'],
            variants: [
              { name: 'Warm Grey', img: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=300&q=80' },
              { name: 'Cream', img: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=300&q=80' },
            ]
          },
          {
            name: 'Zen Rattan Chair',
            price: 'BND 260',
            desc: 'Hand-woven natural rattan in a classic curved silhouette. Light, airy, and pairs naturally with a timber dining table.',
            photos: ['https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=800&q=80', 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80'],
            variants: [
              { name: 'Natural', img: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=300&q=80' },
              { name: 'Whitewash', img: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=300&q=80' },
            ]
          },
        ]
      },
    ]
  },
  'home-office': {
    name: 'Home Office',
    tagline: 'Work from anywhere.',
    subtitle: 'Desks, chairs and shelving for a productive home workspace.',
    hero: 'https://images.unsplash.com/photo-1589384267710-7a170981ca78?w=1600&q=80',
    sections: [
      {
        name: 'Office Chairs',
        products: [
          {
            name: 'Ergo Pro Chair',
            price: 'BND 420',
            badge: 'New',
            desc: 'Breathable mesh back with lumbar support, adjustable armrests, and tilt tension control. Built for full workdays.',
            photos: ['https://images.unsplash.com/photo-1589384267710-7a170981ca78?w=800&q=80', 'https://images.unsplash.com/photo-1596079890744-c1a0462d0975?w=800&q=80'],
            variants: [
              { name: 'Black', img: 'https://images.unsplash.com/photo-1589384267710-7a170981ca78?w=300&q=80' },
              { name: 'Grey', img: 'https://images.unsplash.com/photo-1596079890744-c1a0462d0975?w=300&q=80' },
            ]
          },
          {
            name: 'Luna Task Chair',
            price: 'BND 290',
            desc: 'Padded fabric seat with height adjustment and 360° swivel. Compact profile — ideal for smaller home offices.',
            photos: ['https://images.unsplash.com/photo-1596079890744-c1a0462d0975?w=800&q=80', 'https://images.unsplash.com/photo-1589384267710-7a170981ca78?w=800&q=80'],
            variants: [
              { name: 'Mid Grey', img: 'https://images.unsplash.com/photo-1596079890744-c1a0462d0975?w=300&q=80' },
              { name: 'Navy', img: 'https://images.unsplash.com/photo-1589384267710-7a170981ca78?w=300&q=80' },
            ]
          },
          {
            name: 'Boss Executive Chair',
            price: 'BND 580',
            desc: 'High-back PU leather executive chair with headrest, armrests, and reclining mechanism.',
            photos: ['https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=800&q=80', 'https://images.unsplash.com/photo-1589384267710-7a170981ca78?w=800&q=80'],
            variants: [
              { name: 'Black', img: 'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=300&q=80' },
              { name: 'Brown', img: 'https://images.unsplash.com/photo-1589384267710-7a170981ca78?w=300&q=80' },
            ]
          },
        ]
      },
      {
        name: 'Shelving & Desks',
        products: [
          {
            name: 'Arco Open Shelf',
            price: 'BND 380',
            badge: 'New',
            desc: 'Five-tier open shelving in solid pine. Easy self-installation with included wall anchors.',
            photos: ['https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800&q=80', 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80'],
            variants: [
              { name: 'Natural Pine', img: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=300&q=80' },
              { name: 'White', img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=300&q=80' },
            ]
          },
          {
            name: 'Grid Wall Unit',
            price: 'BND 520',
            desc: 'Modular grid shelving in MDF. Mix and match open and closed sections to suit your storage needs.',
            photos: ['https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800&q=80', 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80'],
            variants: [
              { name: 'White', img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=300&q=80' },
              { name: 'Oak', img: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=300&q=80' },
            ]
          },
          {
            name: 'Como Ladder Shelf',
            price: 'BND 240',
            desc: 'Lean-to ladder shelf in metal and pine. No wall fixings needed — a minimalist display for any office.',
            photos: ['https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800&q=80', 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80'],
            variants: [
              { name: 'Black Metal', img: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=300&q=80' },
              { name: 'Gold', img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=300&q=80' },
            ]
          },
        ]
      },
    ]
  },
  kitchen: {
    name: 'Kitchen',
    tagline: 'Cook, gather, enjoy.',
    subtitle: 'Kitchen storage, islands and bar stools for every home.',
    hero: 'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=1600&q=80',
    sections: [
      {
        name: 'Bar Stools',
        products: [
          {
            name: 'Kota Bar Stool',
            price: 'BND 195',
            badge: 'Best Seller',
            desc: 'Solid ash frame with padded seat, footrest, and non-marking feet. Counter and bar height available.',
            photos: ['https://images.unsplash.com/photo-1592078615290-033ee584e267?w=800&q=80', 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800&q=80'],
            variants: [
              { name: 'Natural Ash', img: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=300&q=80' },
              { name: 'Black', img: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=300&q=80' },
            ]
          },
          {
            name: 'Zen Rattan Stool',
            price: 'BND 260',
            desc: 'Hand-woven natural rattan stool — light, airy, and effortlessly stylish at a kitchen counter or island.',
            photos: ['https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=800&q=80', 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80'],
            variants: [
              { name: 'Natural', img: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=300&q=80' },
              { name: 'Whitewash', img: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=300&q=80' },
            ]
          },
          {
            name: 'Hana Accent Chair',
            price: 'BND 320',
            desc: 'A modern chair with soft linen upholstery and solid wood legs. Doubles as a stylish kitchen counter seat.',
            photos: ['https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800&q=80', 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80'],
            variants: [
              { name: 'Warm Grey', img: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=300&q=80' },
              { name: 'Cream', img: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=300&q=80' },
            ]
          },
        ]
      },
      {
        name: 'Kitchen Tables',
        products: [
          {
            name: 'Halo Round Table',
            price: 'BND 980',
            desc: 'A round oak veneer table that seats 4 comfortably. No sharp corners — ideal for smaller kitchen spaces.',
            photos: ['https://images.unsplash.com/photo-1615876234886-fd9a39fda97f?w=800&q=80', 'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=800&q=80'],
            variants: [
              { name: 'Oak', img: 'https://images.unsplash.com/photo-1615876234886-fd9a39fda97f?w=300&q=80' },
              { name: 'Walnut', img: 'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=300&q=80' },
            ]
          },
          {
            name: 'Clay Bar Table',
            price: 'BND 780',
            desc: 'Concrete-top high dining table with solid steel base. Works beautifully as a kitchen island alternative.',
            photos: ['https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=800&q=80', 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80'],
            variants: [
              { name: 'Concrete Grey', img: 'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=300&q=80' },
            ]
          },
          {
            name: 'Kenji Dining Table',
            price: 'BND 1,650',
            badge: 'New',
            desc: 'Solid ash construction with a natural oiled finish. Seats 4 to 8 — great for open-plan kitchen dining.',
            photos: ['https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80', 'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=800&q=80'],
            variants: [
              { name: '4 Seater', img: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=300&q=80' },
              { name: '6 Seater', img: 'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=300&q=80' },
            ]
          },
        ]
      },
    ]
  },
  bathroom: {
    name: 'Bathroom',
    tagline: 'Your daily sanctuary.',
    subtitle: 'Storage and accessories for a calm, organised bathroom.',
    hero: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=1600&q=80',
    sections: [
      {
        name: 'Storage',
        products: [
          {
            name: 'Cube Storage Unit',
            price: 'BND 320',
            desc: 'Modular cube shelving in moisture-resistant MDF. Ideal for towels, toiletries, and bathroom essentials.',
            photos: ['https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80', 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800&q=80'],
            variants: [
              { name: 'White', img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=300&q=80' },
              { name: 'Oak', img: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=300&q=80' },
            ]
          },
          {
            name: 'Entryway Cabinet',
            price: 'BND 480',
            desc: 'Slim two-door cabinet with internal shelf and bottom drawer. Fits neatly in a bathroom without crowding.',
            photos: ['https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80', 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80'],
            variants: [
              { name: 'Oak Veneer', img: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=300&q=80' },
              { name: 'White', img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=300&q=80' },
            ]
          },
          {
            name: 'Arco Open Shelf',
            price: 'BND 380',
            desc: 'Five-tier open shelving in solid pine. Use in a bathroom for towels, plants, and everyday essentials.',
            photos: ['https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800&q=80', 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80'],
            variants: [
              { name: 'Natural Pine', img: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=300&q=80' },
              { name: 'White', img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=300&q=80' },
            ]
          },
        ]
      },
    ]
  },
  'kids-room': {
    name: 'Kids Room',
    tagline: 'Play, sleep, grow.',
    subtitle: 'Fun and functional furniture for little spaces and big imaginations.',
    hero: 'https://images.unsplash.com/photo-1566140967404-b8b3932483f5?w=1600&q=80',
    sections: [
      {
        name: 'Beds',
        products: [
          {
            name: 'Kaia Single Bed',
            price: 'BND 620',
            badge: 'Best Seller',
            desc: 'Slim metal frame with wooden slats. Lightweight and easy to assemble — perfect for kids and guests.',
            photos: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80', 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80'],
            variants: [
              { name: 'White', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&q=80' },
              { name: 'Pink', img: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=300&q=80' },
              { name: 'Blue', img: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=300&q=80' },
            ]
          },
          {
            name: 'Nora Platform Bed',
            price: 'BND 980',
            desc: 'Low-profile platform bed in oak veneer. Clean, safe design with no sharp edges — available in Single.',
            photos: ['https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80', 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80'],
            variants: [
              { name: 'Oak', img: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=300&q=80' },
              { name: 'White', img: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=300&q=80' },
            ]
          },
          {
            name: 'Lumi Upholstered Bed',
            price: 'BND 1,150',
            desc: 'Padded headboard in soft linen with solid wood slats. A cosy, hotel-style centrepiece even for a kids room.',
            photos: ['https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80', 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80'],
            variants: [
              { name: 'Cream Linen', img: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=300&q=80' },
              { name: 'Blush Pink', img: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=300&q=80' },
            ]
          },
        ]
      },
      {
        name: 'Seating & Relax',
        products: [
          {
            name: 'Tatami Floor Sofa',
            price: 'BND 380',
            badge: 'New',
            desc: 'Low-profile floor sofa with solid foam base and removable velvet cover. Great for play and TV time.',
            photos: ['https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80', 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80'],
            variants: [
              { name: 'Cream', img: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=300&q=80' },
              { name: 'Blush', img: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=300&q=80' },
              { name: 'Teal', img: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=300&q=80' },
            ]
          },
          {
            name: 'Lazy Bean Bag',
            price: 'BND 195',
            desc: 'Oversized microfibre bean bag filled with EPS beads. Lightweight, washable cover. Available in 6 colours.',
            photos: ['https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80', 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80'],
            variants: [
              { name: 'Grey', img: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=300&q=80' },
              { name: 'Blush', img: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=300&q=80' },
            ]
          },
          {
            name: 'Zaisu Floor Chair',
            price: 'BND 220',
            desc: 'Japanese-style legless floor chair with adjustable backrest. Perfect for kids gaming, reading, or relaxing.',
            photos: ['https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80', 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80'],
            variants: [
              { name: 'Beige Linen', img: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=300&q=80' },
              { name: 'Blush', img: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=300&q=80' },
            ]
          },
        ]
      },
      {
        name: 'Storage',
        products: [
          {
            name: 'Cube Storage Unit',
            price: 'BND 320',
            desc: 'Modular cube shelving in MDF. Mix open cubes with colourful fabric inserts for a fun, tidy kids room.',
            photos: ['https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80', 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800&q=80'],
            variants: [
              { name: 'White', img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=300&q=80' },
              { name: 'Pastel Blue', img: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=300&q=80' },
            ]
          },
          {
            name: 'Entryway Cabinet',
            price: 'BND 480',
            desc: 'Two-door cabinet with internal shelf and bottom drawer. Keeps toys and books neatly out of sight.',
            photos: ['https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80', 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80'],
            variants: [
              { name: 'White', img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=300&q=80' },
              { name: 'Oak', img: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=300&q=80' },
            ]
          },
          {
            name: 'Arco Open Shelf',
            price: 'BND 380',
            badge: 'New',
            desc: 'Five-tier open shelving in solid pine. Great for displaying books, toys, and decorations in a kids room.',
            photos: ['https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800&q=80', 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80'],
            variants: [
              { name: 'Natural Pine', img: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=300&q=80' },
              { name: 'White', img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=300&q=80' },
            ]
          },
        ]
      },
    ]
  },
  outdoor: {
    name: 'Outdoor',
    tagline: 'Outside, but better.',
    subtitle: 'Weather-resistant furniture for gardens, balconies and patios.',
    hero: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80',
    sections: [
      {
        name: 'Outdoor Seating',
        products: [
          {
            name: 'Zen Rattan Chair',
            price: 'BND 260',
            badge: 'Best Seller',
            desc: 'Hand-woven natural rattan in a classic curved silhouette. UV-treated — built for outdoor use.',
            photos: ['https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=800&q=80', 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80'],
            variants: [
              { name: 'Natural', img: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=300&q=80' },
              { name: 'Whitewash', img: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=300&q=80' },
            ]
          },
          {
            name: 'Hana Accent Chair',
            price: 'BND 320',
            desc: 'Modern accent chair with weather-resistant fabric and solid teak legs. Suitable for covered outdoor areas.',
            photos: ['https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800&q=80', 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=800&q=80'],
            variants: [
              { name: 'Warm Grey', img: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=300&q=80' },
              { name: 'Natural', img: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=300&q=80' },
            ]
          },
          {
            name: 'Tatami Floor Sofa',
            price: 'BND 380',
            desc: 'Low-profile floor sofa with removable, outdoor-grade cover. Perfect for a garden lounge area.',
            photos: ['https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80', 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80'],
            variants: [
              { name: 'Olive', img: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=300&q=80' },
              { name: 'Sand', img: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=300&q=80' },
            ]
          },
        ]
      },
      {
        name: 'Outdoor Tables',
        products: [
          {
            name: 'Halo Round Table',
            price: 'BND 980',
            desc: 'Round teak veneer table sealed for outdoor use. Seats 4 — ideal for a balcony or covered patio.',
            photos: ['https://images.unsplash.com/photo-1615876234886-fd9a39fda97f?w=800&q=80', 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80'],
            variants: [
              { name: 'Teak', img: 'https://images.unsplash.com/photo-1615876234886-fd9a39fda97f?w=300&q=80' },
              { name: 'Grey Wash', img: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=300&q=80' },
            ]
          },
          {
            name: 'Nara Side Table',
            price: 'BND 680',
            desc: 'Solid teak side table on hairpin legs. Compact enough for a balcony, sturdy enough for daily outdoor use.',
            photos: ['https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80', 'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=800&q=80'],
            variants: [
              { name: 'Teak', img: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=300&q=80' },
            ]
          },
          {
            name: 'Clay Bar Table',
            price: 'BND 780',
            desc: 'Concrete-top high table with solid steel base. Pairs well with rattan stools for an outdoor entertaining area.',
            photos: ['https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=800&q=80', 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80'],
            variants: [
              { name: 'Concrete Grey', img: 'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=300&q=80' },
            ]
          },
        ]
      },
    ]
  },

  decor: {
    name: 'Decor & Lighting',
    tagline: 'The finishing touch.',
    subtitle: 'Warm lighting and curated decor to bring every room to life.',
    hero: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1600&q=80',
    sections: [
      {
        name: 'Lighting',
        products: [
          {
            name: 'Arlo Pendant Light',
            price: 'BND 185',
            badge: 'Best Seller',
            desc: 'Brushed brass pendant with a warm Edison bulb. Ideal above a dining table or kitchen island.',
            photos: [
              'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=800&q=80',
              'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
            ],
            variants: [
              { name: 'Brass', img: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=300&q=80' },
              { name: 'Black', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&q=80' },
            ]
          },
          {
            name: 'Nori Floor Lamp',
            price: 'BND 240',
            desc: 'Slim arc floor lamp with a linen shade. Adds soft ambient light to any reading nook or living corner.',
            photos: [
              'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80',
              'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
            ],
            variants: [
              { name: 'White Linen', img: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=300&q=80' },
              { name: 'Cream',       img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&q=80' },
            ]
          },
          {
            name: 'Kira Table Lamp',
            price: 'BND 120',
            badge: 'New',
            desc: 'Ceramic base with a pleated cotton shade. A warm, sculptural piece for bedside tables and shelves.',
            photos: [
              'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80',
              'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80',
            ],
            variants: [
              { name: 'Sage Green', img: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=300&q=80' },
              { name: 'Terracotta', img: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=300&q=80' },
              { name: 'Cream',      img: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=300&q=80' },
            ]
          },
        ]
      },
      {
        name: 'Decor & Accessories',
        products: [
          {
            name: 'Mori Vase Set',
            price: 'BND 95',
            desc: 'Set of three hand-thrown ceramic vases in graduated sizes. Display together or scatter across shelves.',
            photos: [
              'https://images.unsplash.com/photo-1602872030219-ad2b9a54315c?w=800&q=80',
              'https://images.unsplash.com/photo-1578500351865-d6c3706f181e?w=800&q=80',
            ],
            variants: [
              { name: 'Dusty Rose', img: 'https://images.unsplash.com/photo-1602872030219-ad2b9a54315c?w=300&q=80' },
              { name: 'Bone White', img: 'https://images.unsplash.com/photo-1578500351865-d6c3706f181e?w=300&q=80' },
            ]
          },
          {
            name: 'Woven Wall Hanging',
            price: 'BND 75',
            badge: 'New',
            desc: 'Hand-woven macrame wall art in natural cotton. Adds texture and warmth to any bare wall.',
            photos: [
              'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
              'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
            ],
            variants: [
              { name: 'Natural', img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&q=80' },
              { name: 'Ivory',   img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&q=80' },
            ]
          },
          {
            name: 'Luma Candle Set',
            price: 'BND 48',
            desc: 'Set of four soy wax candles in minimal glass vessels. Soft vanilla and cedar scents for a relaxed atmosphere.',
            photos: [
              'https://images.unsplash.com/photo-1602872030219-ad2b9a54315c?w=800&q=80',
              'https://images.unsplash.com/photo-1578500351865-d6c3706f181e?w=800&q=80',
            ],
            variants: [
              { name: 'Vanilla Cedar', img: 'https://images.unsplash.com/photo-1602872030219-ad2b9a54315c?w=300&q=80' },
              { name: 'Amber Moss',    img: 'https://images.unsplash.com/photo-1578500351865-d6c3706f181e?w=300&q=80' },
            ]
          },
        ]
      },
    ]
  },
};

function getParam(key) {
  return new URLSearchParams(window.location.search).get(key) || 'chairs';
}

function initVariantScroll(row, thumb) {
  function update() {
    const scrollable = row.scrollWidth - row.clientWidth;
    if (scrollable <= 0) { thumb.style.width = '60%'; return; }
    const w = (row.clientWidth / row.scrollWidth) * 100;
    const l = (row.scrollLeft / scrollable) * (100 - w);
    thumb.style.width = w + '%';
    thumb.style.left  = l + '%';
  }
  row.addEventListener('scroll', update);
  window.addEventListener('resize', update);
  update();

  let isDown = false, startX, scrollLeft;
  row.addEventListener('mousedown', e => {
    isDown = true; row.classList.add('grabbing');
    startX = e.pageX - row.offsetLeft;
    scrollLeft = row.scrollLeft;
  });
  row.addEventListener('mouseleave', () => { isDown = false; row.classList.remove('grabbing'); });
  row.addEventListener('mouseup',    () => { isDown = false; row.classList.remove('grabbing'); });
  row.addEventListener('mousemove',  e => {
    if (!isDown) return;
    e.preventDefault();
    row.scrollLeft = scrollLeft - (e.pageX - row.offsetLeft - startX) * 1.5;
  });
}

function buildProductCard(p, idx) {
  const badge = p.badge ? `<span class="product-badge${p.badge === 'Sale' ? ' sale-badge' : ''}">${p.badge}</span>` : '';
  const priceHtml = p.originalPrice
    ? `<strong>${p.price}</strong> <s style="color:var(--light);font-weight:400;margin-left:4px;">${p.originalPrice}</s>`
    : `<strong>${p.price}</strong>`;

  // Split description into up to 3 bullet points on ". " boundaries
  const bullets = p.desc.split(/\.\s+/).filter(Boolean).slice(0, 3)
    .map(b => `<li>${b.replace(/\.$/, '')}</li>`).join('');

  const swatchesHtml = p.variants.map((v, i) => `
    <div class="swatch${i === 0 ? ' active' : ''}" data-card="${idx}" data-vi="${i}"
         style="background-color:${swatchColor(v.name)}" title="${v.name}"></div>`).join('');

  return `
    <div class="product-card">
      <div class="product-card-img-wrap">
        <div class="product-card-img" data-card-idx="${idx}" style="background-image:url('${p.photos[0]}')"></div>
        ${badge}
      </div>
      <div class="product-card-body">
        <div class="product-card-header">
          <h2 class="product-card-name">${p.name}</h2>
          <p class="product-card-price">${priceHtml}</p>
        </div>
        <span class="stock-indicator${p.inStock === false ? ' out-of-stock' : ''}">${p.inStock === false ? 'Out of Stock' : 'In Stock'}</span>
        <ul class="product-card-features">${bullets}</ul>
        <div class="product-card-bottom">
          <div class="product-card-swatches-wrap">
            <span class="product-card-swatches-label">Colour:</span>
            <div class="product-card-swatches">${swatchesHtml}</div>
          </div>
          <a href="#" class="product-card-cta" data-card-idx="${idx}">View Details</a>
        </div>
      </div>
    </div>`;
}

document.addEventListener('DOMContentLoaded', () => {
  const cat = getParam('cat');
  const data = CATEGORIES[cat] || CATEGORIES['chairs'];

  document.title = `${data.name} — Digital Home BN`;

  // Hero
  const hero = document.getElementById('cat-hero');
  hero.style.backgroundImage = `url('${data.hero}')`;
  document.getElementById('cat-title').textContent = data.name;
  document.getElementById('cat-sub').textContent = data.subtitle;

  // Breadcrumb
  document.getElementById('cat-breadcrumb-name').textContent = data.name;

  // Product list
  const list = document.getElementById('product-list');

  if (data.sections && data.sections.length) {
    // Room landing page — hide breadcrumb and filter bar, show sectioned product grid
    document.querySelector('.cat-breadcrumb').style.display = 'none';
    document.querySelector('.filter-bar').style.display = 'none';
    list.classList.add('room-layout');
    list.innerHTML = data.sections.map((section, si) => `
      <div class="room-section">
        <div class="room-section-header">
          <h2 class="room-section-name">${section.name}</h2>
          <div class="room-section-line"></div>
          <span class="room-section-count">${section.products.length} Item${section.products.length !== 1 ? 's' : ''}</span>
        </div>
        <div class="room-grid">
          ${section.products.map((p, ci) => `
            <div class="room-card" data-si="${si}" data-ci="${ci}">
              <div class="room-card-img-wrap">
                <div class="room-card-img" style="background-image:url('${p.photos[0]}')"></div>
                ${p.badge ? `<span class="room-card-badge">${p.badge}</span>` : ''}
              </div>
              <p class="room-card-name">${p.name}</p>
              <p class="room-card-price">${p.price}</p>
            </div>`).join('')}
        </div>
      </div>`).join('');

    list.addEventListener('click', e => {
      const card = e.target.closest('.room-card');
      if (!card) return;
      window.location.href = `product.html?cat=${cat}&si=${card.dataset.si}&ci=${card.dataset.ci}`;
    });
    return;
  }

  let currentProducts = [...data.products];

  function renderProducts() {
    list.innerHTML = currentProducts.map((p, i) => buildProductCard(p, i)).join('');
  }
  renderProducts();

  // Sort dropdown
  const sortBtn  = document.getElementById('sort-btn');
  const sortMenu = document.getElementById('sort-menu');

  sortBtn.addEventListener('click', e => {
    e.stopPropagation();
    sortMenu.classList.toggle('open');
  });

  document.addEventListener('click', () => sortMenu.classList.remove('open'));

  sortMenu.querySelectorAll('[data-sort]').forEach(btn => {
    btn.addEventListener('click', () => {
      const sort = btn.dataset.sort;
      sortMenu.querySelectorAll('[data-sort]').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      sortBtn.childNodes[0].textContent = btn.textContent + ' ';
      sortMenu.classList.remove('open');

      const parsePrice = p => parseInt(p.price.replace(/[^0-9]/g, ''));
      if (sort === 'price-asc')  currentProducts = [...data.products].sort((a,b) => parsePrice(a) - parsePrice(b));
      else if (sort === 'price-desc') currentProducts = [...data.products].sort((a,b) => parsePrice(b) - parsePrice(a));
      else if (sort === 'name-asc')   currentProducts = [...data.products].sort((a,b) => a.name.localeCompare(b.name));
      else currentProducts = [...data.products];
      renderProducts();
    });
  });

  // Swatch click — update active state and main card image
  list.addEventListener('click', e => {
    const swatch = e.target.closest('.swatch');
    if (!swatch) return;
    const cardIdx = swatch.dataset.card;
    const vi = parseInt(swatch.dataset.vi);
    list.querySelectorAll(`.swatch[data-card="${cardIdx}"]`).forEach(s => s.classList.remove('active'));
    swatch.classList.add('active');
    const product = data.products[parseInt(cardIdx)];
    const cardImg = list.querySelector(`.product-card-img[data-card-idx="${cardIdx}"]`);
    if (cardImg && product) cardImg.style.backgroundImage = `url('${product.variants[vi].img}')`;
  });

  // View Details — navigate to product page
  list.addEventListener('click', e => {
    const cta = e.target.closest('.product-card-cta');
    if (!cta) return;
    e.preventDefault();
    const cardIdx = cta.dataset.cardIdx;
    window.location.href = `product.html?cat=${cat}&ci=${cardIdx}`;
  });

  // Active nav link
  document.querySelectorAll('.nav-links a').forEach(link => {
    if (link.href.includes(`cat=${cat}`)) link.classList.add('active');
  });
});
