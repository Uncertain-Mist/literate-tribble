export interface Category {
  id: string
  name: string
  description: string
  imageUrl: string
}

export interface ProductAttributes {
  shelfZone: string
  visibleInPhotos: string[]
}

export interface Product {
  sku: string
  name: string
  categoryId: string
  brand: string
  unit: string
  purchasePrice: number
  sellingPrice: number
  imageUrl: string
  attributes: ProductAttributes
}

export interface SeedData {
  currency: string
  categories: Category[]
  products: Product[]
}
