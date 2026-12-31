import { stegaClean } from '@sanity/client/stega'
import { Stack, useLocalSearchParams } from 'expo-router'
import { Image, ScrollView, Text, View } from 'react-native'

import { useQuery } from '@/hooks/useQueryStore'
import { PRODUCT_BY_SLUG_QUERY, type SanityProduct } from '@/sanity/queries'
import { urlFor } from '@/utils/imageUrl'
import { createDataAttributeProp } from '@/utils/preview'

export default function ProductDetailScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>()
  const cleanSlug = stegaClean(typeof slug === 'string' ? slug : '')
  const { data, loading } = useQuery<SanityProduct | null>(PRODUCT_BY_SLUG_QUERY, { slug: cleanSlug })

  if (loading && !data) {
    return (
      <View className='flex-1 items-center justify-center bg-white p-6'>
        <Stack.Screen options={{ title: 'Product' }} />
        <Text className='text-sm text-gray-500'>Loading product...</Text>
      </View>
    )
  }

  if (!data) {
    return (
      <View className='flex-1 items-center justify-center bg-white p-6'>
        <Stack.Screen options={{ title: 'Not found' }} />
        <Text className='text-base font-medium text-gray-700'>Product not found.</Text>
      </View>
    )
  }

  const cleanId = stegaClean(data._id)
  const cleanType = stegaClean(data._type)
  const imageUri = data.image ? urlFor(data.image)?.width(900).url() : stegaClean(data.imageUrl)
  const imageAttr = createDataAttributeProp({
    id: cleanId,
    type: cleanType,
    path: data.image ? 'image' : 'imageUrl',
  })

  return (
    <ScrollView className='flex-1 bg-white' contentContainerClassName='gap-4 p-5'>
      <Stack.Screen options={{ title: stegaClean(data.name) || 'Product' }} />

      {imageUri ? (
        <Image {...imageAttr} source={{ uri: imageUri }} className='h-72 w-full rounded-2xl bg-gray-100' />
      ) : null}

      <View className='gap-2'>
        {data.categoryName ? (
          <Text className='text-xs font-semibold text-blue-600'>{data.categoryName}</Text>
        ) : null}
        <Text className='text-2xl font-bold text-gray-900'>{data.name}</Text>
        {data.brand ? <Text className='text-sm text-gray-600'>{data.brand}</Text> : null}
        {typeof data.sellingPrice === 'number' ? (
          <Text className='text-xl font-bold text-gray-900'>₹{data.sellingPrice}</Text>
        ) : null}
        {data.unit ? <Text className='text-sm text-gray-500'>Unit: {data.unit}</Text> : null}
        {data.sku ? <Text className='text-xs text-gray-400'>SKU: {data.sku}</Text> : null}
      </View>
    </ScrollView>
  )
}
