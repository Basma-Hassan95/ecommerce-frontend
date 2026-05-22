import { View, Text, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { logout } from '../services/api';

export default function DrawerContent({ navigation }) {
  // Temporary user data
   const user = {
    name: 'Aashifa Khan',
    email: 'aashifa@gmail.com',
    avatar: 'https://randomuser.me/api/portraits/women/68.jpg', // placeholder image
  };

  

  const navigateToScreen = (screenName, params = {}) => {
    // Close drawer first (optional but smooth)
    navigation.closeDrawer();
    // Use jumpTo for screens inside the same drawer navigator
    navigation.jumpTo(screenName, params);
  };

  return (
    <View className="flex-1 pt-20 px-4 bg-white dark:bg-gray-900">
       <View className="items-center mb-6 pb-4 border-b border-gray-200 dark:border-gray-700">
        <View className="bg-purple-100 dark:bg-purple-900 rounded-full w-20 h-20 items-center justify-center border-2 border-purple-600">
          <Feather name="user" size={40} color="#9333ea" />
        </View>
        <Text className="text-lg font-bold mt-2 text-black dark:text-white">{user.name}</Text>
        <Text className="text-gray-500 dark:text-gray-400">{user.email}</Text>
      </View>
      {/* HomeTabs is the drawer screen that contains BottomTabs */}
      <TouchableOpacity onPress={() => navigateToScreen('HomeTabs', { screen: 'Home' })} className="flex-row items-center py-4">
        <Feather name="home" size={24} color="black" />
        <Text className="ml-4 text-lg">Home</Text>
      </TouchableOpacity>

      {/* For Shop, we also navigate to HomeTabs but with screen=Shop */}
      <TouchableOpacity onPress={() => navigateToScreen('HomeTabs', { screen: 'Shop' })} className="flex-row items-center py-4">
        <Feather name="shopping-bag" size={24} color="black" />
        <Text className="ml-4 text-lg">Shop</Text>
      </TouchableOpacity>

      {/* Orders is a separate drawer screen */}
      <TouchableOpacity onPress={() => navigateToScreen('Orders')} className="flex-row items-center py-4">
        <Feather name="package" size={24} color="black" />
        <Text className="ml-4 text-lg">My Orders</Text>
      </TouchableOpacity>

      {/* Profile is a separate drawer screen */}
      <TouchableOpacity onPress={() => navigateToScreen('Profile')} className="flex-row items-center py-4">
        <Feather name="user" size={24} color="black" />
        <Text className="ml-4 text-lg">My Profile</Text>
      </TouchableOpacity>

      {/* Logout: close drawer and navigate to Login (outside drawer) */}
      <TouchableOpacity
        onPress={() => {
          
          navigation.closeDrawer();
          navigation.navigate('Login');
        }}
        className="flex-row items-center py-4 mt-auto border-t border-gray-200"
      >
        <Feather name="log-out" size={24} color="black" />
        <Text className="ml-4 text-lg">Logout</Text>
      </TouchableOpacity>
    </View>
  );
}