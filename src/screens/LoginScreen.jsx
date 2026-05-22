import { View, Text, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useState } from 'react';
import { Feather, FontAwesome } from '@expo/vector-icons';
import { login } from '../services/api';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (!email || !password) {
      setError('Please enter email and password');
      return;
    }

    setLoading(true);
    setError('');
    
    const result = await login(email, password);
    
    setLoading(false);
    
    if (result.error) {
      setError(result.error || 'Login failed. Please try again.');
    } else if (result.token) {
      // Token already saved in api.js, navigate to MainApp
      navigation.replace('MainApp');
    } else {
      setError('Invalid response from server');
    }
  };

  return (
    <View className="flex-1 bg-white p-6 justify-center">
      <Text className="text-3xl font-bold text-center mb-2">Welcome Back!</Text>
      <Text className="text-gray-500 text-center mb-8">Sign in to continue</Text>

      {/* Error Message */}
      {error ? (
        <View className="bg-red-100 p-3 rounded-lg mb-4">
          <Text className="text-red-600 text-center">{error}</Text>
        </View>
      ) : null}

      {/* Email */}
      <View className="flex-row items-center border border-gray-300 rounded-lg px-3 mb-4">
        <Feather name="mail" size={20} color="#9ca3af" />
        <TextInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          className="flex-1 p-3 ml-2"
          autoCapitalize="none"
          keyboardType="email-address"
        />
      </View>

      {/* Password */}
      <View className="flex-row items-center border border-gray-300 rounded-lg px-3 mb-2">
        <Feather name="lock" size={20} color="#9ca3af" />
        <TextInput
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          className="flex-1 p-3 ml-2"
        />
      </View>

      {/* Forgot Password */}
      <TouchableOpacity
        onPress={() => navigation.navigate('ForgotPassword')}
        className="self-end mb-6"
      >
        <Text className="text-purple-600">Forgot Password</Text>
      </TouchableOpacity>

      {/* Login Button */}
      <TouchableOpacity
        onPress={handleLogin}
        disabled={loading}
        className={`py-3 rounded-lg mb-6 ${loading ? 'bg-purple-400' : 'bg-purple-600'}`}
      >
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text className="text-white text-center font-bold">Login</Text>
        )}
      </TouchableOpacity>

      {/* OR Continue with */}
      <View className="flex-row items-center mb-6">
        <View className="flex-1 h-px bg-gray-300" />
        <Text className="mx-3 text-gray-400">OR Continue with</Text>
        <View className="flex-1 h-px bg-gray-300" />
      </View>

      {/* Social Icons */}
      <View className="flex-row justify-center space-x-8">
        <TouchableOpacity className="bg-gray-100 p-3 rounded-full">
          <FontAwesome name="google" size={24} color="#db4437" />
        </TouchableOpacity>
        <TouchableOpacity className="bg-gray-100 p-3 rounded-full">
          <FontAwesome name="facebook" size={24} color="#4267B2" />
        </TouchableOpacity>
      </View>

      {/* SignUp Link */}
      <View className="flex-row justify-center mt-8">
        <Text className="text-gray-500">Don't have an account?</Text>
        <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
          <Text className="text-purple-600 font-semibold">Sign Up</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}