import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native';
import { useState, useEffect } from 'react';
import { Feather } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fetchOrderHistory } from '../services/api';

export default function OrdersScreen({ navigation }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    setLoading(true);
    const data = await fetchOrderHistory();
    if (data.error) {
      console.log('Error loading orders:', data.error);
      setOrders([]);
    } else {
      setOrders(data);
    }
    setLoading(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered': return 'text-green-600 bg-green-100';
      case 'Processing': return 'text-yellow-600 bg-yellow-100';
      case 'Shipped': return 'text-blue-600 bg-blue-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

   const renderOrder = ({ item }) => {
    // Console log yahan bracket ke andar hona chahiye
    if (item && item.items) {
      console.log("Single Product Data:", item.items);
    }

    return (
      <View className="bg-white rounded-lg p-4 mb-3 mx-4 shadow-sm">
        <View className="flex-row justify-between items-center mb-2">
          <Text className="font-bold text-gray-800">Order #{item._id?.slice(-6)}</Text>
          <Text className="text-gray-500 text-xs">
            {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : ''}
          </Text>
        </View>
        
        {item.items && item.items.map((product, idx) => (
          <View key={idx} className="flex-row items-center mb-2">
            <Image 
              source={{ uri: product.image }} 
              className="w-12 h-12 rounded-lg mr-3 bg-gray-100" 
              resizeMode="cover"
            />
            <View className="flex-1">
              <Text className="font-semibold text-black">{product.name}</Text>
              <Text className="text-gray-500">Qty: {product.quantity} | Size: {product.selectedSize}</Text>
            </View>
            <Text className="text-purple-600 font-bold">${product.price}</Text>
          </View>
        ))}
        
        <View className="flex-row justify-between items-center mt-2 pt-2 border-t border-gray-100">
          <View className={`px-3 py-1 rounded-full ${getStatusColor(item.status)}`}>
            <Text className="text-xs font-semibold">{item.status || 'Processing'}</Text>
          </View>
          <Text className="font-bold text-black">Total: ${item.total}</Text>
        </View>
      </View>
    );
  };



  if (loading) {
    return (
      <SafeAreaView className="flex-1 justify-center items-center bg-gray-100">
        <Text>Loading orders...</Text>
      </SafeAreaView>
    );
  }

  if (orders.length === 0) {
    return (
      <SafeAreaView className="flex-1 justify-center items-center bg-gray-100">
        <Feather name="package" size={64} color="gray" />
        <Text className="text-gray-500 text-lg mt-4">No orders yet</Text>
        <TouchableOpacity 
          onPress={() => navigation.navigate('Home')}
          className="mt-4 bg-purple-600 px-6 py-2 rounded-full"
        >
          <Text className="text-white">Start Shopping</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-100">
      <View className="bg-white pt-4 pb-4 px-4 flex-row items-center border-b border-gray-200">
        <TouchableOpacity onPress={() => navigation.goBack()} className="p-2">
          <Feather name="arrow-left" size={24} color="black" />
        </TouchableOpacity>
        <Text className="text-xl font-bold text-center flex-1 text-black mr-8">My Orders</Text>
      </View>

      <FlatList
        data={orders}
        renderItem={renderOrder}
        keyExtractor={(item) => item._id}
        contentContainerStyle={{ paddingTop: 16, paddingBottom: 20 }}
      />
    </SafeAreaView>
  );
}