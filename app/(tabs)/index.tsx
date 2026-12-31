import { stegaClean } from '@sanity/client/stega'
import { type Href, useRouter } from 'expo-router'
import { FlatList, Image, Pressable, Text, View } from 'react-native'

import { AuthControls } from '@/components/AuthControls'
import { useQuery } from '@/hooks/useQueryStore'
import { PRODUCTS_QUERY, type SanityProduct } from '@/sanity/queries'
import { urlFor } from '@/utils/imageUrl'
import { createDataAttributeProp } from '@/utils/preview'

export default function CatalogScreen() {
  const router = useRouter()
  const { data, loading, error } = useQuery<SanityProduct[]>(PRODUCTS_QUERY)

  return (
    <View className='flex-1 bg-white'>
      <View className='flex-row items-center justify-between border-b border-gray-200 px-5 py-4'>
        <View>
          <Text className='text-xl font-bold text-gray-900'>Storefront</Text>
          <Text className='text-xs text-gray-500'>Sanity Visual Editing enabled</Text>
        </View>
        <AuthControls />
      </View>

      {loading && !data ? (
        <View className='flex-1 items-center justify-center p-6'>
          <Text className='text-sm text-gray-500'>Loading products...</Text>
        </View>
      ) : error ? (
        <View className='flex-1 items-center justify-center p-6'>
          <Text className='text-center text-sm text-red-600'>Failed to load products from Sanity.</Text>
        </View>
      ) : !data?.length ? (
        <View className='flex-1 items-center justify-center p-6'>
          <Text className='text-center text-base font-medium text-gray-800'>No published products yet</Text>
          <Text className='mt-2 text-center text-sm text-gray-500'>
            Publish a product in Sanity Studio (or switch to Drafts in Presentation mode) to see it here.
          </Text>
        </View>
      ) : (
        <FlatList
          data={data}
          keyExtractor={(item) => stegaClean(item._id)}
          contentContainerClassName='gap-4 p-4'
          renderItem={({ item }) => {
            const cleanId = stegaClean(item._id)
            const cleanType = stegaClean(item._type)
            const cleanSlug = stegaClean(item.slug)
            const imageUri = item.image ? urlFor(item.image)?.width(600).url() : stegaClean(item.imageUrl)
            const imageAttr = createDataAttributeProp({
              id: cleanId,
              type: cleanType,
              path: item.image ? 'image' : 'imageUrl',
            })

            return (
              <Pressable
                className='flex-row items-center gap-4 rounded-2xl border border-gray-200 bg-white p-3 active:opacity-80'
                onPress={() => {
                  if (cleanSlug) {
                    router.push(`/product/${encodeURIComponent(cleanSlug)}` as Href)
                  }
                }}>
                {imageUri ? (
                  <Image
                    {...imageAttr}
                    source={{ uri: imageUri }}
                    className='h-20 w-20 rounded-xl bg-gray-100'
                  />
                ) : (
                  <View className='h-20 w-20 items-center justify-center rounded-xl bg-gray-100'>
                    <Text className='text-xs text-gray-400'>No image</Text>
                  </View>
                )}

                <View className='flex-1 gap-1'>
                  {item.categoryName ? (
                    <Text className='text-xs font-medium text-blue-600'>{item.categoryName}</Text>
                  ) : null}
                  <Text className='text-base font-semibold text-gray-900'>{item.name}</Text>
                  {item.brand ? <Text className='text-xs text-gray-500'>{item.brand}</Text> : null}
                  {typeof item.sellingPrice === 'number' ? (
                    <Text className='text-sm font-bold text-gray-900'>₹{item.sellingPrice}</Text>
                  ) : null}
                </View>
              </Pressable>
            )
          }}
        />
      )}
    </View>
  )
}
