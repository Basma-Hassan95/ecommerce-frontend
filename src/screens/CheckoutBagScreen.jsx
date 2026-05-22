import { View, Text, ScrollView, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { fetchCart } from '../services/api'; 

export default function CheckoutBagScreen({ route, navigation }) {
  // Get address from previous screen
  const { address } = route.params || {};
  
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    setLoading(true);
    const data = await fetchCart();
    if (data.error) {
      console.log('Error loading cart:', data.error);
    } else {
      setCartItems(data.items || []);
      const total = (data.items || []).reduce((sum, item) => sum + item.price * item.quantity, 0);
      setTotalPrice(total);
    }
    setLoading(false);
  };

  const calculateItemTotal = (item) => {
    return item.price * item.quantity;
  };

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color="#9333ea" />
        <Text className="mt-2 text-gray-500">Loading bag...</Text>
      </View>
    );
  }

  if (cartItems.length === 0) {
    return (
      <View className="flex-1 justify-center items-center bg-gray-100">
        <Feather name="shopping-bag" size={64} color="gray" />
        <Text className="text-gray-500 text-lg mt-4">Cart is empty</Text>
        <TouchableOpacity 
          onPress={() => navigation.navigate('Home')}
          className="mt-4 bg-purple-600 px-6 py-2 rounded-full"
        >
          <Text className="text-white">Continue Shopping</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-100">
      {/* Header */}
      <View className="bg-white pt-12 pb-4 px-4 flex-row items-center border-b border-gray-200">
        <TouchableOpacity onPress={() => navigation.goBack()} className="p-2">
          <Feather name="arrow-left" size={24} color="black" />
        </TouchableOpacity>
        <Text className="text-xl font-bold flex-1 text-center mr-8">Shopping Bag</Text>
      </View>

      <ScrollView className="p-4">
        {/* Delivery Address Summary */}
        {address && (
          <View className="bg-white rounded-lg p-4 mb-4">
            <Text className="text-lg font-bold mb-2">Delivery Address</Text>
            <Text className="text-gray-700">Name: {address.name}</Text>
            <Text className="text-gray-700">Address: {address.street}, {address.city}, {address.pincode}</Text>
          </View>
        )}

        {/* Cart Items */}
        {cartItems.map((item, index) => (
          <View key={index} className="bg-white rounded-lg p-4 mb-3">
            <View className="flex-row">
              <Image source={{ uri: item.image }} className="w-20 h-20 rounded-lg mr-3" />
              <View className="flex-1">
                <Text className="font-bold text-base">{item.name}</Text>
                <Text className="text-gray-500">Size: {item.selectedSize || 'M'}</Text>
                <Text className="text-gray-500">Qty: {item.quantity}</Text>
                <Text className="text-purple-600 font-bold mt-1">${item.price} each</Text>
                
              </View>
            </View>
            <View className="flex-row justify-between mt-3 pt-2 border-t border-gray-100">
              <Text className="font-bold">Subtotal:</Text>
              <Text className="font-bold text-purple-600">${calculateItemTotal(item)}</Text>
            </View>
          </View>
        ))}

        {/* Order Payment Details */}
        <View className="bg-white rounded-lg p-4 mb-4">
          <Text className="text-lg font-bold mb-2">Order Payment Details</Text>
          <View className="flex-row justify-between mb-1">
            <Text>Order Amount</Text>
            <Text>${totalPrice}</Text>
          </View>
          <View className="flex-row justify-between mb-1">
            <Text>Convenience Fee</Text>
            <Text>$0</Text>
          </View>
          <TouchableOpacity className="mb-1">
            <Text className="text-purple-600">Apply Coupon</Text>
          </TouchableOpacity>
          <View className="flex-row justify-between mb-2">
            <Text>Delivery Fee</Text>
            <Text>Free</Text>
          </View>
          <View className="flex-row justify-between mt-2 pt-2 border-t border-gray-200">
            <Text className="font-bold">Order Total</Text>
            <Text className="font-bold text-purple-600">${totalPrice}</Text>
          </View>
          <TouchableOpacity className="mt-2">
            <Text className="text-purple-600">EMI Available Details</Text>
          </TouchableOpacity>
        </View>

        {/* Proceed Button */}
        <TouchableOpacity
          onPress={() => navigation.navigate('CheckoutPayment', { 
            address: address || null, 
            totalPrice, 
            cartItems:cartItems.map(item => ({
    ...item,
    image: item.image || item.productImage   // ensure image is present
  }))
          })}
          className="bg-purple-600 py-4 rounded-lg mb-8"
        >
          <Text className="text-white text-center font-bold text-lg">Proceed to Payment</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}