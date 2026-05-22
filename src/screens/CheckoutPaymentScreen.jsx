import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { placeOrder } from '../services/api';
import { useState } from 'react';

export default function CheckoutPaymentScreen({ navigation, route }) {
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('COD');

  const { address, totalPrice, cartItems } = route.params || {};

  // Calculate shipping and grand total
  const shipping = totalPrice > 50 ? 0 : 5; 
  const grandTotal = (totalPrice || 0) + shipping;

  const handlePlaceOrder = async () => {
    // Corrected address validation
    if (!address || !address.name || !address.street || !address.city || !address.pincode) {
      alert('Delivery address not found. Please go back and add address');
      return;
    }

    console.log('Cart items before order:', cartItems);

    setLoading(true);
    const result = await placeOrder(address, paymentMethod,cartItems);
    setLoading(false);

    if (result.error) {
      alert('Error placing order: ' + result.error);
    } else {
      navigation.replace('CheckoutSuccess', {
        orderId: result._id,
        total: result.total || grandTotal,
        orderDate: result.createdAt || new Date().toISOString()
      });
    }
  };

  return (
    <View className="flex-1 bg-gray-100">
      {/* Header */}
      <View className="bg-white pt-12 pb-4 px-4 flex-row items-center border-b border-gray-200">
        <TouchableOpacity onPress={() => navigation.goBack()} className="p-2">
          <Feather name='arrow-left' size={24} color="black" />
        </TouchableOpacity>
        <Text className="text-xl font-bold flex-1 text-center mr-8">Checkout</Text>
      </View>

      {/* Scrollable Content */}
      <ScrollView 
        className="flex-1" 
        contentContainerStyle={{ flexGrow: 1, padding: 16 }}
      >
        {/* Main Content Area */}
        <View className="flex-1">
          {/* Order Summary Card */}
          <View className="bg-white rounded-lg p-4 mb-4 shadow-sm">
            <Text className="text-lg font-bold mb-2">Order Summary</Text>
            <View className="flex-row justify-between mb-1">
              <Text className="text-gray-600">Subtotal</Text>
              <Text className="font-bold">${totalPrice || 0}</Text>
            </View>
            <View className="flex-row justify-between mb-1">
              <Text className="text-gray-600">Shipping</Text>
              <Text className="font-bold">${shipping}</Text>
            </View>
            <View className="flex-row justify-between mt-2 pt-2 border-t border-gray-100">
              <Text className="font-bold text-lg">Grand Total</Text>
              <Text className="font-bold text-lg text-purple-600">${grandTotal}</Text>
            </View>
          </View>

          {/* Payment Selection */}
          <View className="bg-white rounded-lg p-4 mb-4 shadow-sm">
            <Text className="text-lg font-bold mb-3">Payment Method</Text>
            
            <TouchableOpacity
              onPress={() => setPaymentMethod('COD')}
              className="flex-row items-center justify-between mb-4"
            >
              <View className="flex-row items-center">
                <View className={`w-5 h-5 rounded-full border-2 mr-3 items-center justify-center ${paymentMethod === 'COD' ? 'border-purple-600' : 'border-gray-400'}`}>
                  {paymentMethod === 'COD' && <View className="w-3 h-3 rounded-full bg-purple-600" />}
                </View>
                <Text className="text-black font-medium">Cash on Delivery</Text>
              </View>
              {paymentMethod === 'COD' && <Feather name="check-circle" size={20} color="#9333ea" />}
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setPaymentMethod('Card')}
              className="flex-row items-center justify-between"
            >
              <View className="flex-row items-center">
                <View className={`w-5 h-5 rounded-full border-2 mr-3 items-center justify-center ${paymentMethod === 'Card' ? 'border-purple-600' : 'border-gray-400'}`}>
                  {paymentMethod === 'Card' && <View className="w-3 h-3 rounded-full bg-purple-600" />}
                </View>
                <Text className="text-black font-medium">Credit / Debit Card</Text>
              </View>
              {paymentMethod === 'Card' && <Feather name="check-circle" size={20} color="#9333ea" />}
            </TouchableOpacity>
          </View>

          {/* Delivery Address */}
          {address && (
            <View className="bg-white rounded-lg p-4 mb-4 shadow-sm">
              <View className="flex-row items-center mb-2">
                <Feather name="map-pin" size={18} color="#9333ea" className="mr-2" />
                <Text className="text-lg font-bold">Delivery Address</Text>
              </View>
              <Text className="text-gray-800 font-semibold">{address.name}</Text>
              <Text className="text-gray-600">{address.street}</Text>
              <Text className="text-gray-600">{address.city} - {address.pincode}</Text>
            </View>
          )}
        </View>

        {/* Place Order Button Area */}
        <View className="mt-4">
          <TouchableOpacity
            onPress={handlePlaceOrder}
            disabled={loading}
            className={`py-4 rounded-xl shadow-md ${loading ? 'bg-gray-400' : 'bg-purple-600'}`}
          >
            <Text className="text-white text-center font-bold text-lg">
              {loading ? 'Processing...' : `Pay $${grandTotal}`}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
