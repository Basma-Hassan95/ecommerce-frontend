import { View, Text, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { Feather } from '@expo/vector-icons';
import { clearCart } from '../services/api';

export default function CheckoutSuccessScreen({ navigation, route }) {
  const [loading, setLoading] = useState(false);
  
  // Get order details from route params (passed from payment screen)
  const { orderId, total, orderDate } = route.params || {};
  
  // Calculate shipping (same as payment screen logic)
  const shipping = (total || 0) > 50 ? 0 : 5;
  const grandTotal = (total || 0) + shipping;

  const handleContinue = async () => {
    setLoading(true);
    // Clear cart from backend
    const result = await clearCart();
    if (result.error) {
      console.log('Error clearing cart:', result.error);
    }
    setLoading(false);
    
    // Navigate to Orders screen (MainApp mein Orders tab)
    navigation.replace('MainApp', { screen: 'Orders' });
  };

  return (
    <View className="flex-1 bg-gray-100">
      {/* Header */}
      <View className="bg-white pt-12 pb-4 px-4 flex-row items-center border-b border-gray-200">
        <TouchableOpacity onPress={() => navigation.goBack()} className="p-2">
          <Feather name="arrow-left" size={24} color="black" />
        </TouchableOpacity>
        <Text className="text-xl font-bold flex-1 text-center mr-8">Order Confirmation</Text>
      </View>

      <View className="flex-1 justify-center items-center p-6">
        {/* Success Icon */}
        <View className="bg-green-100 p-4 rounded-full mb-6">
          <Feather name="check-circle" size={64} color="green" />
        </View>
        
        <Text className="text-2xl font-bold mb-2 text-center">Order Placed Successfully!</Text>
        <Text className="text-gray-500 text-center mb-6">Thank you for your purchase</Text>

        {/* Order Details Card */}
        <View className="bg-white rounded-lg p-4 w-full mb-6">
          {orderId && (
            <View className="flex-row justify-between mb-2">
              <Text className="text-gray-600">Order ID:</Text>
              <Text className="font-bold text-purple-600">{orderId.slice(-8)}</Text>
            </View>
          )}
          <View className="flex-row justify-between mb-2">
            <Text>Order Total</Text>
            <Text className="font-bold">${total || 0}</Text>
          </View>
          <View className="flex-row justify-between mb-2">
            <Text>Shipping</Text>
            <Text className="font-bold">${shipping}</Text>
          </View>
          <View className="flex-row justify-between pt-2 border-t border-gray-200">
            <Text className="font-bold text-lg">Grand Total</Text>
            <Text className="font-bold text-lg text-purple-600">${grandTotal}</Text>
          </View>
        </View>

        {/* Continue Button */}
        <TouchableOpacity
          onPress={handleContinue}
          disabled={loading}
          className={`py-4 px-8 rounded-lg ${loading ? 'bg-gray-400' : 'bg-purple-600'}`}
        >
          <Text className="text-white text-center font-bold text-lg">
            {loading ? 'Processing...' : 'View My Orders'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}