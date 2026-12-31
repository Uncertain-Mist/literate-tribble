import type { SeedData } from './types'

export const seed: SeedData = {
  currency: 'INR',
  categories: [
    {
      id: 'hair-care',
      name: 'Hair Care',
      description: 'Shampoos, conditioners, hair oils, serums, and hair color',
      imageUrl:
        'https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'skin-care',
      name: 'Skin Care',
      description: 'Face washes, moisturizers, creams, lotions, and lip care',
      imageUrl: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'baby-care',
      name: 'Baby Care',
      description: 'Gentle lotions, powders, washes, and oils',
      imageUrl:
        'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'fragrances',
      name: 'Fragrances & Deodorants',
      description: 'Perfume gift sets, body sprays, and roll-ons',
      imageUrl:
        'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'makeup-face',
      name: 'Makeup & Face Prep',
      description: 'Foundations, primers, compacts, and setting sprays',
      imageUrl:
        'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'accessories',
      name: 'Beauty & Hair Accessories',
      description: 'Combs, clips, elastics, puffs, and manicure tools',
      imageUrl:
        'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&w=800&q=80',
    },
  ],
  products: [
    {
      sku: 'COS-HC-001',
      name: 'Hair Fall Control Shampoo',
      categoryId: 'hair-care',
      brand: 'Dove',
      unit: 'bottle',
      purchasePrice: 265,
      sellingPrice: 340,
      imageUrl:
        'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?auto=format&fit=crop&w=800&q=80',
      attributes: { shelfZone: 'upper-mid', visibleInPhotos: ['1', '2'] },
    },
    {
      sku: 'COS-HC-002',
      name: 'Anti-Dandruff Shampoo',
      categoryId: 'hair-care',
      brand: 'Head & Shoulders',
      unit: 'bottle',
      purchasePrice: 295,
      sellingPrice: 380,
      imageUrl:
        'https://images.unsplash.com/photo-1585232351009-aa87416fca90?auto=format&fit=crop&w=800&q=80',
      attributes: { shelfZone: 'upper-mid', visibleInPhotos: ['1', '2'] },
    },
    {
      sku: 'COS-HC-003',
      name: 'Damage Repair Conditioner',
      categoryId: 'hair-care',
      brand: 'Tresemme',
      unit: 'bottle',
      purchasePrice: 245,
      sellingPrice: 320,
      imageUrl:
        'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=800&q=80',
      attributes: { shelfZone: 'upper-mid', visibleInPhotos: ['1'] },
    },
    {
      sku: 'COS-HC-004',
      name: 'Herbal Hair Oil',
      categoryId: 'hair-care',
      brand: 'Parachute Advansed',
      unit: 'bottle',
      purchasePrice: 155,
      sellingPrice: 205,
      imageUrl:
        'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=80',
      attributes: { shelfZone: 'mid', visibleInPhotos: ['1'] },
    },
    {
      sku: 'COS-HC-005',
      name: 'Permanent Hair Color',
      categoryId: 'hair-care',
      brand: 'Color Mate',
      unit: 'box',
      purchasePrice: 135,
      sellingPrice: 199,
      imageUrl:
        'https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=800&q=80',
      attributes: { shelfZone: 'mid', visibleInPhotos: ['1'] },
    },
    {
      sku: 'COS-SC-001',
      name: 'Purifying Neem Face Wash',
      categoryId: 'skin-care',
      brand: 'Himalaya',
      unit: 'tube',
      purchasePrice: 140,
      sellingPrice: 185,
      imageUrl: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80',
      attributes: { shelfZone: 'lower-mid', visibleInPhotos: ['1'] },
    },
    {
      sku: 'COS-SC-002',
      name: 'Soft Moisturizing Cream',
      categoryId: 'skin-care',
      brand: "Pond's",
      unit: 'jar',
      purchasePrice: 180,
      sellingPrice: 240,
      imageUrl:
        'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80',
      attributes: { shelfZone: 'lower-mid', visibleInPhotos: ['1', '2'] },
    },
    {
      sku: 'COS-SC-003',
      name: 'Antiseptic Skin Cream',
      categoryId: 'skin-care',
      brand: 'Boroline',
      unit: 'tube',
      purchasePrice: 58,
      sellingPrice: 78,
      imageUrl:
        'https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?auto=format&fit=crop&w=800&q=80',
      attributes: { shelfZone: 'lower', visibleInPhotos: ['1', '2'] },
    },
    {
      sku: 'COS-SC-004',
      name: 'Body Lotion',
      categoryId: 'skin-care',
      brand: 'Nivea',
      unit: 'bottle',
      purchasePrice: 255,
      sellingPrice: 335,
      imageUrl: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=800&q=80',
      attributes: { shelfZone: 'lower-mid', visibleInPhotos: ['1'] },
    },
    {
      sku: 'COS-BC-001',
      name: 'Baby Lotion & Powder Set',
      categoryId: 'baby-care',
      brand: "Johnson's",
      unit: 'bottle',
      purchasePrice: 310,
      sellingPrice: 410,
      imageUrl:
        'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=800&q=80',
      attributes: { shelfZone: 'upper-mid', visibleInPhotos: ['1', '2'] },
    },
    {
      sku: 'COS-BC-002',
      name: 'Gentle Baby Wash',
      categoryId: 'baby-care',
      brand: 'Himalaya',
      unit: 'bottle',
      purchasePrice: 215,
      sellingPrice: 285,
      imageUrl:
        'https://images.unsplash.com/photo-1584305574647-0cc949a2bb9f?auto=format&fit=crop&w=800&q=80',
      attributes: { shelfZone: 'upper-mid', visibleInPhotos: ['1', '2'] },
    },
    {
      sku: 'COS-FR-001',
      name: 'Luxury Perfume Discovery Set',
      categoryId: 'fragrances',
      brand: 'Bella Vita',
      unit: 'box',
      purchasePrice: 360,
      sellingPrice: 549,
      imageUrl:
        'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80',
      attributes: { shelfZone: 'wall-display', visibleInPhotos: ['3'] },
    },
    {
      sku: 'COS-FR-002',
      name: 'Scent Body Spray',
      categoryId: 'fragrances',
      brand: 'Fogg',
      unit: 'can',
      purchasePrice: 175,
      sellingPrice: 250,
      imageUrl:
        'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80',
      attributes: { shelfZone: 'wall-display', visibleInPhotos: ['3'] },
    },
    {
      sku: 'COS-FR-003',
      name: 'Envy Eau De Parfum / Spray',
      categoryId: 'fragrances',
      brand: 'Envy',
      unit: 'can',
      purchasePrice: 185,
      sellingPrice: 269,
      imageUrl:
        'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80',
      attributes: { shelfZone: 'wall-display', visibleInPhotos: ['3'] },
    },
    {
      sku: 'COS-MF-001',
      name: 'HD Liquid Foundation',
      categoryId: 'makeup-face',
      brand: 'Generic / Store Stock',
      unit: 'bottle',
      purchasePrice: 220,
      sellingPrice: 399,
      imageUrl:
        'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80',
      attributes: { shelfZone: 'mid-right', visibleInPhotos: ['1', '2'] },
    },
    {
      sku: 'COS-MF-002',
      name: 'Makeup Fixer Spray',
      categoryId: 'makeup-face',
      brand: 'Hyper Fix',
      unit: 'bottle',
      purchasePrice: 190,
      sellingPrice: 349,
      imageUrl:
        'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80',
      attributes: { shelfZone: 'mid-right', visibleInPhotos: ['1', '2'] },
    },
    {
      sku: 'COS-AC-001',
      name: 'Hair Bands & Rubber Assortment',
      categoryId: 'accessories',
      brand: 'Unbranded',
      unit: 'pack',
      purchasePrice: 35,
      sellingPrice: 79,
      imageUrl:
        'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&w=800&q=80',
      attributes: { shelfZone: 'bins', visibleInPhotos: ['3'] },
    },
    {
      sku: 'COS-AC-002',
      name: 'Nail Clipper & Grooming Kit',
      categoryId: 'accessories',
      brand: 'Unbranded',
      unit: 'pack',
      purchasePrice: 65,
      sellingPrice: 149,
      imageUrl:
        'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=800&q=80',
      attributes: { shelfZone: 'left-edge', visibleInPhotos: ['1'] },
    },
  ],
}

export default seed
