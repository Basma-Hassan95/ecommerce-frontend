import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { fetchCart } from '../services/api';
import { useEffect, useState } from 'react';
import { TextInput } from 'react-native';

export default function CheckoutAddressScreen({ navigation}){
    const [cartItems,setCartItems] = useState([]);
    const [loading,setLoading] = useState();
    const [totalPrice, setTotalPrice] = useState(0);

    // Address State (pre-filled or empty)

    const [address,setAddress] = useState({
        name: '',
        street: '',
        city:'',
        pincode:''

    });
    const[showAddressForm, setShowAddressForm] = useState(false);

    useEffect(() =>{
        loadCart();
    }, []);

    const loadCart = async () =>{
        setLoading(true);
        const data = await fetchCart();
        if(data.error){
            console.log('Error loading Set:', data.error);
        }else{
            setCartItems(data.items || []);
            const total = (data.items || []).reduce((sum,item)=> sum + item.price * item.quantity,0);
            setTotalPrice(total);
        }

        setLoading(false);
    };

    const calculateItemTotal = (item) =>{
        return item.price * item.quantity;
    };

    if(loading){
        return(
            <View className="flex-1 justify-center items-center bg-gray-100">
                <Text>Loading...</Text>
            </View>
        )
    }

    if(cartItems.length === 0){
        return(
            <View className="flex-1 justify-center items-center bg-gray-100">
                <Text className="text-lg">Your cart is empty</Text>
                <TouchableOpacity
                  onPress={() => navigation.navigate('Home')}
                  className="mt-4 bg-purple-600 px-6 py-2 rounded-full"
                >
                    <Text className="text-white">Continue Shopping</Text>

                </TouchableOpacity>
            </View>
        )
    } 


    return(
        <View className="flex-1 bg-gray-100">
            {/* Header */}

            <View className="bg-white pt-12 pb-4 px-4 flex-row items-center border-b border-gray-200">
                <TouchableOpacity onPress={() => navigation.goBack()} className="p-2">
                    <Feather name='arrow-left' size={24} color="black"/>
                </TouchableOpacity>
                <Text className="text-xl font-bold flex-1 text-center mr-8">Checkout</Text>
            </View>

            <ScrollView className="p-4">
               {/* Delivery Address */}

               <View className="bg-white rounded-lg p-4 mb-4">
                     <Text className="text-lg font-bold mb-2">Delivery Address</Text>
                     {!showAddressForm ? (
                        <View>
                        {address.name ? (
                            <View>
                            <Text className="text-gray-700">Name: {address.name}</Text>
                            <Text className="text-gray-700">Address: {address.street}, {address.city}, {address.pincode}</Text>
                            </View>

                        ):(
                            <Text className="text-gray-500 italic">No address saved.please add your delivery address</Text>
                        )}
                        <TouchableOpacity
                          onPress={()=> setShowAddressForm(true)}
                          className="mt-2"
                        >
                            <Text className="text-purple-600">{address.name ? 'Change Address' : 'Add Address'}</Text>

                        </TouchableOpacity>
                        </View>
                     ) :(
                        <View>
                            <TextInput
                              placeholder='Full Name'
                              value={address.name}
                              onChangeText={(text) => setAddress({...address, name:text})}
                              className="border border-gray-300 rounded-lg p-2 mb-2"
                            />
                            <TextInput
                             placeholder='Street Address'
                             value={address.street}
                             onChangeText={(text) => setAddress({...address, street: text})}
                             className="border border-gray-300 rounded-lg p-2 mb-2"
                            />
                            <TextInput
                             placeholder='City'
                             value={address.city}
                             onChangeText={(text) => setAddress({...address, city:text})}
                             className="border border-gray-300 rounded-lg p-2 mb-2"
                            />
                            <TextInput
                              placeholder='Pincode'
                              value={address.pincode}
                              onChangeText={(text) => setAddress({...address,pincode:text})}
                              keyboardType='numeric'
                              className="border border-gray-300 rounded-lg p-2 mb-2"
                            />
                            <TouchableOpacity
                             onPress={() =>{
                                if(address.name && address.street && address.city && address.pincode) {
                                    setShowAddressForm(false);
                                } else{
                                    alert('Please fill all address fields')
                                }
                             }}
                             className="bg-purple-600 py-2 rounded-lg mt-2"
                            >
                                 <Text className="text-white text-center">Save Address</Text>
                            </TouchableOpacity>
                        </View>
                     )}
                    
               </View>

              {/* Shopping List (cart Items) */}

                <Text className="text-lg font-bold mb-2">Shopping List</Text>
                 {cartItems.map((item, index) => (
                   <View key={index} className="bg-white rounded-lg p-4 mb-3">
                    <View className="flex-row">
                     <Image source={{ uri: item.image }} className="w-20 h-20 rounded-lg mr-3" />
                    <View className="flex-1">
                    <Text className="font-bold text-base">{item.name}</Text>
                   <Text className="text-gray-500">Size: {item.selectedSize}</Text>
                    <View className="flex-row items-center mt-1">
                  <Text className="text-purple-600 font-bold">${item.price}</Text>
                  </View>
               </View>
               </View>
            <View className="flex-row justify-between mt-3 pt-2 border-t border-gray-100">
              <Text>Quantity: {item.quantity}</Text>
              <Text className="font-bold">${calculateItemTotal(item)}</Text>
            </View>
          </View>
        ))}

        {/* Total price */}

        <View className="bg-white rounded-lg p-4 mb-4">
            <View className="flex-row justify-between">
                <Text className="font-bold text-lg" >Total Amount:</Text>
                <Text className="font-bold text-lg text-purple-600">${totalPrice}</Text>

            </View>

        </View>

              {/* Place order button */}
              <TouchableOpacity
                onPress={() =>{
                    if(!address.name || !address.street || !address.city || !address.pincode){
                        alert("please add your delivery address");
                        return;
                    }
                    navigation.navigate('CheckoutBag', {address, totalPrice})
                }}
                className="bg-purple-600 py-4 rounded-lg mb-8"
              >
                <Text className="text-white text-center font-bold text-lg">Proceed to Payment</Text>

              </TouchableOpacity>

              
            </ScrollView>
        </View>
    )
}