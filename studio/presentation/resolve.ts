import {defineLocations, type PresentationPluginOptions} from 'sanity/presentation'

export const resolve: PresentationPluginOptions['resolve'] = {
  locations: {
    category: defineLocations({
      select: {
        name: 'name',
        slug: 'slug.current',
      },
      resolve: (doc) => ({
        locations: [
          {
            title: doc?.name || 'Catalog',
            href: '/',
          },
        ],
      }),
    }),
    product: defineLocations({
      select: {
        name: 'name',
        slug: 'slug.current',
      },
      resolve: (doc) => ({
        locations: [
          {
            title: 'Storefront Catalog',
            href: '/',
          },
          ...(doc?.slug
            ? [
                {
                  title: doc?.name || 'Product',
                  href: `/product/${doc.slug}`,
                },
              ]
            : []),
        ],
      }),
    }),
  },
}
