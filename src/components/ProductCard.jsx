import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'

const ProductCard = ({ product, onPress }) => {
  // Agar product undefined hai to kuch mat dikhao
  if (!product) {
    return null;
  }

  return (
    <View>
      <TouchableOpacity onPress={onPress} className="w-40 m-2 bg-white rounded-xl p-2 shadow-sm">
        <Image
          source={{ uri: product.image || 'https://via.placeholder.com/200' }}
          className="w-full h-40 rounded-lg"
          resizeMode='cover'
        />
        <Text className="text-sm font-semibold mt-2" numberOfLines={1}>
          {product.name || 'Product'}
        </Text>
        <View className="flex-row justify-between items-center mt-1">
          <Text className="text-lg font-bold text-blue-600">
            ${product.price || '0'}
          </Text>
          <Text className="text.xs">
            ⭐ {product.rating || '0'}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  )
}

export default ProductCard