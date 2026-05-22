import 'react-native-gesture-handler'; 
import "./global.css";                 
import React from 'react';
import {View, TouchableOpacity } from 'react-native';
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createDrawerNavigator } from '@react-navigation/drawer';
import DrawerContent from './src/components/DrawerContent'
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Feather } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

// Screens
import HomeScreen from "./src/screens/HomeScreen";
import CartScreen from "./src/screens/CartScreen";
import WhishlistScreen from "./src/screens/WishlistScreen";
import ProfileScreen from "./src/screens/ProfileScreen";
import ProductDetailsScreen from "./src/screens/ProductDetailsScreen";
import ShopScreen from './src/screens/ShopScreen';
import SplashScreen from './src/screens/SplashScreen';
import LoginScreen from './src/screens/LoginScreen'
import OnboardingScreen from './src/screens/OnboardingScreen';
import SignUpScreen from './src/screens/SignUpScreen';
import ForgotPasswordScreen from './src/screens/ForgotPasswordScreen';
import CheckoutAddressScreen from './src/screens/CheckoutAddressScreen';
import CheckoutBagScreen from './src/screens/CheckoutBagScreen';
import CheckoutPaymentScreen from './src/screens/CheckoutPaymentScreen';
import CheckoutSuccessScreen from './src/screens/CheckoutSuccessScreen';
import OrdersScreen from './src/screens/OrdersScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import { useNavigation } from '@react-navigation/native';
import { useRoute } from '@react-navigation/native';

// Contexts
import { CartProvider } from './src/contexts/CartContext';
import { WishlistProvider } from './src/contexts/WishlistContext';


const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

// 1. HomeStack Define Karein
function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
       
      <Stack.Screen name="HomeScreen" component={HomeScreen} />
      <Stack.Screen name="ProductDetailsScreen" component={ProductDetailsScreen} />
    </Stack.Navigator>
  );
}

// 2. BottomTabs Define Karein
function BottomTabs() {
 
  const navigation = useNavigation();
  const route = useRoute();
  const initialTab = route.params?.screen || 'Home';
  return (
    <View  className="flex-1">
    <Tab.Navigator
    initialRouteName={initialTab}
      screenOptions={({ route }) => ({
        headerShown: true,
        headerTitleAlign: 'center',
        headerLeft: () => (  // ← DRAWER ICON ADD KARO
            <TouchableOpacity onPress={() => navigation.openDrawer()} className="ml-4">
              <Feather name="menu" size={24} color="black" />
            </TouchableOpacity>
          ),
        headerRight: () => (
          <TouchableOpacity onPress={() => alert('Cart clicked')} className='mr-4'>
            <Feather name="shopping-bag" size={24} color="black" />
          </TouchableOpacity>
        ),
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'Home') iconName = 'home';
          else if (route.name === 'Cart') iconName = 'shopping-cart';
          else if (route.name === 'Wishlist') iconName = 'heart';
          else if (route.name === 'Profile') iconName = 'user';
          else if (route.name === 'Settings') iconName = 'settings'; 
          return <Feather name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#9333ea',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen name="Home" component={HomeStack} />
      <Tab.Screen name="Cart" component={CartScreen} />
      <Tab.Screen name="Wishlist" component={WhishlistScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
    </View>
  );
}

function DrawerNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <DrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerActiveTintColor: '#9333ea',
        drawerInactiveTintColor: 'gray',
      }}
    >
      <Drawer.Screen name="HomeTabs" component={BottomTabs} />
      <Drawer.Screen name="Orders" component={OrdersScreen} />
      <Drawer.Screen name="Profile" component={ProfileScreen} />
    </Drawer.Navigator>
  );
}

// 3. Main App Function
export default function App() {

    const MyTheme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: 'white',
    },
  };
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      
      <CartProvider>
        <WishlistProvider>
          <NavigationContainer>
            <StatusBar style="auto" />
            <Stack.Navigator screenOptions={{ headerShown: false }}>
               {/* Auth & Onboarding Screens */}
              <Stack.Screen name="Splash" component={SplashScreen} />
              <Stack.Screen name="Onboarding" component={OnboardingScreen} />
              <Stack.Screen name="Login" component={LoginScreen} />
              <Stack.Screen name="SignUp" component={SignUpScreen} />
              <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
              
              {/* ✅ ProductDetails – Root stack mein (Wishlist ke liye direct access) */}
              <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />

               {/* Main App (Bottom Tabs) */}
              
              <Stack.Screen name="MainApp" component={DrawerNavigator} />

              
              {/* Checkout Screens */}
              <Stack.Screen name="CheckoutAddress" component={CheckoutAddressScreen} />
              <Stack.Screen name="CheckoutBag" component={CheckoutBagScreen} />
              <Stack.Screen name="CheckoutPayment" component={CheckoutPaymentScreen} />
              <Stack.Screen name="CheckoutSuccess" component={CheckoutSuccessScreen} />
              
            </Stack.Navigator>
            
          </NavigationContainer>
        </WishlistProvider>
      </CartProvider>
      
    </GestureHandlerRootView>
  );
}
