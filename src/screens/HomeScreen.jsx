import { View, Text, ScrollView, FlatList, TouchableOpacity } from 'react-native';
import { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import ProductCard from '../components/ProductCard';
import { fetchProducts } from '../services/api';

const categories = ['All', 'Phones', 'Watches', 'Accessories'];

const HomeScreen = () => {
  const navigation = useNavigation();
  const [products, setProducts] = useState([]);      
  const [loading, setLoading] = useState(true);       
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    loadProducts();
  }, []);

 const loadProducts = async () => {
    try {
      setLoading(true); // Loading shuru
      const data = await fetchProducts();
      
      console.log('===== PRODUCTS DATA =====');
      if (data && !data.error) {
        setProducts(data);
      } else {
        console.log('Error fetching products:', data.error);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false); // ✅ Yeh line missing thi, loading khatam
    }
  };

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory);

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-gray-50">
        <Text>Loading products...</Text>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-gray-50">
      {/* Banner Section */}
      <View className="bg-purple-600 mx-4 mt-4 rounded-2xl p-6">
        <Text className="text-white text-2xl font-bold">50% off</Text>
        <Text className="text-white text-lg mt-1">On everything today</Text>
        <TouchableOpacity className="bg-white px-4 py-2 rounded-full w-28 mt-3">
          <Text className="text-purple-600 font-semibold text-center">Get Now</Text>
        </TouchableOpacity>
      </View>

      {/* Categories Section */}
      <View className="mt-4 px-4">
        <Text className="text-lg font-bold mb-3">Categories</Text>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={categories}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => setSelectedCategory(item)}
              className={`px-4 py-2 rounded-full mr-2 ${
                selectedCategory === item ? 'bg-purple-600' : 'bg-gray-200'
              }`}
            >
              <Text className={selectedCategory === item ? 'text-white' : 'text-gray-800'}>
                {item}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Products Grid */}
      <View className="px-4 mt-4 mb-8">
        <View className="flex-row justify-between items-center mb-3">
          <Text className="text-lg font-bold">Popular</Text>
          <TouchableOpacity>
            <Text className="text-purple-600">See All</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={filteredProducts}
          keyExtractor={(item) => item._id.toString()}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: 'space-between' }}
          renderItem={({ item }) => (
            <ProductCard
              product={{
                id: item._id,
                name: item.name,
                price: item.price,
                rating: item.rating,
                image: item.image,
                category: item.category
              }}
              onPress={() => navigation.navigate('ProductDetailsScreen', { product: item })}
            />
          )}
          scrollEnabled={false}
        />
      </View>
    </ScrollView>
  );
};

export default HomeScreen;