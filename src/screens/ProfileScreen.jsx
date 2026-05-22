import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { useState } from 'react';
import { Feather } from '@expo/vector-icons';
import { logout } from '../services/api';
import AsyncStorage from '@react-native-async-storage/async-storage';


export default function ProfileScreen({navigation}){

  // Personal Detail

  const [email,setEmail] = useState('aashifa@gmail.com')
  const [password, setPassword] = useState('******')

  // Business Address

  const [pincode, setPincode] = useState('450116');
  const [address, setAddress] = useState('216 St Paul Rd')
  const [city,setCity] = useState('London');
  const [state,setState] = useState('N1 2LL');
  const [country,setCountry] = useState('United Kingdom'); 
 
  // Bank Account Details

  const [accountNumber, setAccountNumber] = useState('20430xxxxx');
  const [accountHolder, setAccountHolder] = useState('Basma Hassan');
  const [ifscCode, setIfscCode] = useState('SBIN00428')

  const handleLogout = async () => {
  await logout();
  navigation.replace('Login');
};


  return(
     <ScrollView className="flex-1 bg-gray-100 ">
      {/* Header */}
      <View className="bg-white pt-12 pb-4 px-4 flex-row items-center justify-between border-b border-gray-200 ">
        <TouchableOpacity>
          <Feather name="arrow-left" size={20} color="black" />
        </TouchableOpacity>
        <Text className="text-xl font-bold text-black ">Profile</Text>
        <TouchableOpacity onPress={() => alert('Edit Profile')} className="p-2">
          <Feather name="edit-2" size={22} color="#9333ea" />
        </TouchableOpacity>
      </View>

      <View className="p-4">
        {/* Profile Picture */}
        <View className="items-center mb-6">
          <View className="relative">
            <View className="bg-purple-100  rounded-full w-28 h-28 items-center justify-center border-2 border-purple-600">
              <Feather name="user" size={48} color="#9333ea" />
            </View>
            <TouchableOpacity className="absolute bottom-0 right-0 bg-purple-600 rounded-full p-2">
              <Feather name="camera" size={16} color="white" />
            </TouchableOpacity>
          </View>
          <Text className="text-lg font-semibold text-black mt-2">Aashifa Khan</Text>
          <Text className="text-gray-500 ">Edit Profile</Text>
        </View>

        {/* Personal Details */}
        <View className=" bg-white rounded-lg p-4 mb-4">
          <Text className="text-xl font-bold text-black  mb-3">Personal Details</Text>
          <Text className="text-gray-600  mb-1">Email Address</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            className="border border-gray-300 rounded-lg p-3 mb-3 text-black "
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <Text className="text-gray-600  mb-1">Password</Text>
          <TextInput
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            className="border border-gray-300 rounded-lg p-3 mb-2 text-black "
          />
          <TouchableOpacity className="self-end">
            <Text className="text-purple-600 font-semibold">Change Password</Text>
          </TouchableOpacity>
        </View>

        {/* Business Address */}
        <View className="bg-white rounded-lg p-4 mb-4">
          <Text className="text-xl font-bold text-black mb-3">Business Address Details</Text>
          <Text className="text-gray-600  mb-1">Pincode</Text>
          <TextInput
            value={pincode}
            onChangeText={setPincode}
            keyboardType="numeric"
            className="border border-gray-300  rounded-lg p-3 mb-3 text-black "
          />
          <Text className="text-gray-600  mb-1">Address</Text>
          <TextInput
            value={address}
            onChangeText={setAddress}
            className="border border-gray-300  rounded-lg p-3 mb-3 text-black "
          />
          <Text className="text-gray-600  mb-1">City</Text>
          <TextInput
            value={city}
            onChangeText={setCity}
            className="border border-gray-300 rounded-lg p-3 mb-3 text-black "
          />
          <Text className="text-gray-600  mb-1">State</Text>
          <TextInput
            value={state}
            onChangeText={setState}
            className="border border-gray-300  rounded-lg p-3 mb-3 text-black "
          />
          <Text className="text-gray-600  mb-1">Country</Text>
          <TextInput
            value={country}
            onChangeText={setCountry}
            className="border border-gray-300  rounded-lg p-3 text-black "
          />
        </View>

        {/* Bank Account Details */}
        <View className="bg-white  rounded-lg p-4 mb-4">
          <Text className="text-xl font-bold text-black  mb-3">Bank Account Details</Text>
          <Text className="text-gray-600 mb-1">Bank Account Number</Text>
          <TextInput
            value={accountNumber}
            onChangeText={setAccountNumber}
            keyboardType="numeric"
            className="border border-gray-300  rounded-lg p-3 mb-3 text-black "
          />
          <Text className="text-gray-600 mb-1">Account Holder's Name</Text>
          <TextInput
            value={accountHolder}
            onChangeText={setAccountHolder}
            className="border border-gray-300  rounded-lg p-3 mb-3 text-black "
          />
          <Text className="text-gray-600 -300 mb-1">IFSC Code</Text>
          <TextInput
            value={ifscCode}
            onChangeText={setIfscCode}
            className="border border-gray-300 rounded-lg p-3 text-black "
          />
        </View>


        {/* Save Button */}
        <TouchableOpacity
         onPress={handleLogout}
         className="bg-purple-600 py-4 rounded-lg mb-8">
          <Text className="text-white text-center font-bold text-lg">Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )

}