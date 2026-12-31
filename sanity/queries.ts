import type { SanityImageSource } from '@sanity/image-url'
import groq, { defineQuery } from 'groq'

export interface SanityProduct {
  _id: string
  _type: 'product'
  sku?: string
  name?: string
  slug?: string
  brand?: string
  unit?: string
  sellingPrice?: number
  image?: SanityImageSource | null
  imageUrl?: string
  categoryName?: string
  attributes?: { shelfZone?: string; visibleInPhotos?: string[] }
}

export const PRODUCTS_QUERY = defineQuery(
  groq`*[_type == "product"] | order(name asc){
    _id,
    _type,
    sku,
    name,
    "slug": slug.current,
    brand,
    unit,
    sellingPrice,
    image,
    imageUrl,
    "categoryName": category->name
  }`,
)

export const PRODUCT_BY_SLUG_QUERY = defineQuery(
  groq`*[_type == "product" && slug.current == $slug][0]{
    _id,
    _type,
    sku,
    name,
    "slug": slug.current,
    brand,
    unit,
    sellingPrice,
    image,
    imageUrl,
    attributes,
    "categoryName": category->name
  }`,
)
