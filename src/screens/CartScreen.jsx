import { View, Text, FlatList, Image, TouchableOpacity } from 'react-native';
import { useState, useEffect } from 'react';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { fetchCart, updateCartItem, removeFromCart } from '../services/api';

export default function CartScreen() {
  const navigation = useNavigation();
  const [cartItems,setCartItems] = useState([]);
  const [loading,setLoading] = useState(true);
  const [totalprice,setTotalPrice] = useState(0);


  // load cart from backend

  useEffect(()=>{
    loadCart();
  }, [])

  const loadCart = async () =>{
    setLoading(true);
    const data = await fetchCart();
    if(data.error){
      console.log('Error loading cart:', data.error)
    } else{
      setCartItems(data.items || []);
      calculateTotal(data.items || []);
    }
    setLoading(false);

  };

  const calculateTotal = (items) =>{
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    setTotalPrice(total);
  }

  const handleUpdateQuantity = async (productId, selectedSize, newQuantity)=>{
    if(newQuantity < 1){
      await handleRemoveItem(productId,selectedSize)
      return;
    }

    const result = await updateCartItem(productId, selectedSize, newQuantity);
    if(!result.error){
      loadCart(); // reload cart after update
    }
  };

  const handleRemoveItem = async(productId, selectedSize) =>{
    const result = await removeFromCart(productId, selectedSize);
    if(!result.error){
      loadCart(); // reload cart after remove
    }
  }

  const renderCartItem = ({ item }) => (
    
    <View className="flex-row p-4 bg-white mb-2 rounded-lg mx-4">
      <Image source={{ uri: item.image }} className="w-20 h-20 rounded-lg" />
      
      <View className="flex-1 ml-3">
        <Text className="font-bold text-lg">{item.name}</Text>
        <Text className="text-gray-500">Size: {item.selectedSize}</Text>
        <Text className="text-purple-600 font-bold">${item.price}</Text>
        
        <View className="flex-row items-center mt-2">
          <TouchableOpacity
            onPress={() => handleUpdateQuantity(item.productId, item.selectedSize, item.quantity - 1)}
            className="bg-gray-200 px-3 py-1 rounded"
          >
            <Text className="text-lg">-</Text>
          </TouchableOpacity>
          
          <Text className="mx-4 text-lg">{item.quantity}</Text>
          
          <TouchableOpacity
            onPress={() => handleUpdateQuantity(item.productId, item.selectedSize, item.quantity + 1)}
            className="bg-gray-200 px-3 py-1 rounded"
          >
            <Text className="text-lg">+</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            onPress={() => handleRemoveItem(item.productId, item.selectedSize)}
            className="ml-auto"
          >
            <Feather name="trash-2" size={20} color="red" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  if(loading){
    return(
      <View className="flex-1 justify-center items-center bg-gray-100">
          <Text>Loading cart....</Text>
      </View>
    )
  }

  if (cartItems.length === 0) {
    return (
      <View className="flex-1 justify-center items-center">
        <Feather name="shopping-bag" size={64} color="gray" />
        <Text className="text-gray-500 text-lg mt-4">Cart is empty</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-100">
      <FlatList
        data={cartItems}
        renderItem={renderCartItem}
        keyExtractor={(item,index) => `${item.productId}-${item.selectedSize}-${index}`}
        contentContainerStyle={{ paddingTop: 16 }}
      />

      <View className="bg-white p-4 border-t border-gray-200">
        <View className="flex-row justify-between mb-4">
          <Text className="text-lg font-bold">Total:</Text>
          <Text className="text-2xl font-bold text-purple-600">
            ${totalprice}
          </Text>
        </View>
        
        <TouchableOpacity 
         onPress={() => navigation.navigate('CheckoutAddress')}
        className="bg-purple-600 py-4 rounded-full">
          <Text className="text-white text-center font-bold text-lg">
            Checkout
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}