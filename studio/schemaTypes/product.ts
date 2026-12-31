import {defineArrayMember, defineField, defineType} from 'sanity'

export const product = defineType({
  name: 'product',
  type: 'document',
  fields: [
    defineField({
      name: 'sku',
      title: 'SKU',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'name'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      type: 'reference',
      to: [{type: 'category'}],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'brand',
      type: 'string',
    }),
    defineField({
      name: 'unit',
      type: 'string',
    }),
    defineField({
      name: 'sellingPrice',
      type: 'number',
      validation: (rule) => rule.required().min(0),
    }),
    defineField({
      name: 'image',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'imageUrl',
      title: 'External Image URL',
      type: 'url',
    }),
    defineField({
      name: 'attributes',
      type: 'object',
      fields: [
        defineField({name: 'shelfZone', type: 'string'}),
        defineField({
          name: 'visibleInPhotos',
          type: 'array',
          of: [defineArrayMember({type: 'string'})],
        }),
      ],
    }),
  ],
})
