import { View, Text, TextInput, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { useState } from 'react';
import { Feather, FontAwesome } from '@expo/vector-icons';
import { signup } from '../services/api';

export default function SignUpScreen({navigation}){
    const [name,setName] = useState('');
    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');
    const [loading, setloading] = useState(false);
    const [error,setError] = useState('');


    const handleSignup = async () =>{
        if(!name || !email || !password){
            setError('Please fill all fields')
            return;
        }

        setloading(true);
        setError('');

        const result = await signup(name,email,password);

        setloading(false);

        if(result.error){
            setError(result.error || 'Signup failed. Please try again');
        } else if(result.token){
             //Token already saved in api.js, navigation to Main app
             navigation.replace('MainApp');
        }else{
            setError('Invalid response from server')
        }
    }

    return(
        <View className="flex-1 bg-white p-6 justify-center">
           <Text className="text-3xl font-bold text-center mb-2">Create an Account</Text>
           <Text className="text-gray-500 text-center mb-8">Sign up to get started</Text>

           {/* Error */}

           {error ? (
            <View className="bg-red-100 p-3 rounded-lg mb-4">

                <Text className="text-red-600 text-center">{error}</Text>

            </View>
           ):(null)}

           {/* Name */}

           <View className="flex-row items-center border border-gray-300 rounded-lg px-3 mb-4">
               <Feather name='user' size={20} color="#9ca3af"/>
               <TextInput
                 placeholder='Full Name'
                 value={name}
                 onChangeText={setName}
                 className="flex-1 p-3 ml-2"
                 autoCapitalize='words'
               />
           </View>

           {/* Email */}

           <View className="flex-row items-center border border-gray-300 rounded-lg px-3 mb-4">
            <Feather name="mail" size={20} color="#9ca3af"/>
            <TextInput
             placeholder='Email'
             value={email}
             onChangeText={setEmail}
             className="flex-1 p-3 ml-2"
             autoCapitalize="none"
             keyboardType="email-address"
            />
           </View>

           {/* Password */}
               
               <View className="flex-row items-center border border-gray-300 rounded-lg px-3 mb-2">
                <Feather name="lock" size={20} color="#9ca3af"/>
                <TextInput
                placeholder='Password'
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                className="flex-1 p-3 ml-2"
                />
               </View>

               {/* Terms */}

               <Text className="text-xs text-gray-400 text-center my-4">
                     By clicking the Register button, you agree to the public offer
               </Text>

               {/* Registration Button */}

               <TouchableOpacity 
                 onPress={handleSignup}
                 disabled={loading}
                 className={`py-3 rounded-lg mb-6 ${loading ? 'bg-purple-400' : 'bg-purple-600'}`}>
                    {loading ? (
                        <ActivityIndicator color="white"/>
                    ):(
                        <Text className="text-white text-center font-bold">Create an Account</Text>
                    )}
                    
               </TouchableOpacity>

                 {/* OR Continue with */}
               <View className="flex-row items-center mb-6">
                <View className="flex-1 h-px bg-gray-300" />
               <Text className="mx-3 text-gray-400">OR Continue with</Text>
              <View className="flex-1 h-px bg-gray-300" />
               </View>

               {/* Social Icons */}

               <View className="flex-row justify-center gap-4">
                        <TouchableOpacity className="bg-gray-100 p-3 rounded-full">
                            <FontAwesome name="google" size={24} color="#db4437" />
                        </TouchableOpacity>
                        <TouchableOpacity className="bg-gray-100 p-3 rounded-full">
          <FontAwesome name="facebook" size={24} color="#4267B2" />
        </TouchableOpacity>
               </View>

               {/* Login Link */}

               <View className="flex-row justify-center mt-8">
                <Text className="text-gray-500">I Already Have an Account?</Text>
                <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                    <Text className="text-purple-600 font-semibold">Login</Text>
                </TouchableOpacity>

               </View>


        </View>
    )
}

