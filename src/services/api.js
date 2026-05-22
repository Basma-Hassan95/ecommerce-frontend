import AsyncStorage from '@react-native-async-storage/async-storage';

// TIP: Agar Android Emulator hai to 'http://10.0.2' check karein
// Agar Real Phone hai to ipconfig se naya IP confirm karke yahan likhein
const BASE_URL = 'https://ecommerce-backend-production-f2c1.up.railway.app/api';

// Get Token from storage
const getToken = async () => {
    return await AsyncStorage.getItem('token');
};

// Auth Apis
// signup
export const signup = async(name, email, password) => {
    try {
        const res = await fetch(`${BASE_URL}/auth/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password })
        });

        const data = await res.json();
        if (data.token) {
            await AsyncStorage.setItem('token', data.token);
        }
        return data;
    } catch (error) {
        return { error: error.message };
    }
};

// Login
export const login = async(email, password) => {
    try {
        const res = await fetch(`${BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();
        if (data.token) {
            await AsyncStorage.setItem('token', data.token);
        }
        return data;
    } catch (error) {
        return { error: error.message };
    }
};

// Logout 
export const logout = async () => {
    await AsyncStorage.removeItem('token');
};

// Check if user is logged in
export const isLoggedIn = async () => {
    const token = await getToken();
    return token !== null;
};

// Product APIs
// Get all products
export const fetchProducts = async () => {
    try {
        const res = await fetch(`${BASE_URL}/products`);
        return await res.json();
    } catch (error) {
        return { error: error.message };
    }
};

// GET single product (Fixed Type Error)
export const fetchProductsById = async (id) => {
    try {
        const res = await fetch(`${BASE_URL}/products/${id}`);
        return await res.json();
    } catch (error) {
        return { error: error.message };
    }
};

// CART APIs
// Get cart
export const fetchCart = async () => {
    try {
        const token = await getToken();
        if (!token) return { error: 'No token found' };
        const res = await fetch(`${BASE_URL}/cart`, {
            headers: { 'x-auth-token': token }
        });
        return await res.json();
    } catch (error) {
        return { error: error.message };
    }
};

// Add to cart
export const addToCart = async(productId, name, price, image, selectedSize, quantity) => {
    try {
        const token = await getToken();
        if (!token) return { error: 'No token found' };
        const res = await fetch(`${BASE_URL}/cart/add`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-auth-token': token
            },
            body: JSON.stringify({ productId, name, price, image, selectedSize, quantity })
        });
        return await res.json();
    } catch (error) {
        return { error: error.message };
    }
};

// Update cart item quantity (Fixed Syntax & Reference Error)
export const updateCartItem = async (productId, selectedSize, quantity) => {
    try {
        const token = await getToken();
        if (!token) return { error: 'No token found' };
        const res = await fetch(`${BASE_URL}/cart/update`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'x-auth-token': token
            },
            body: JSON.stringify({ productId, selectedSize, quantity })
        });
        return await res.json();
    } catch (error) {
        return { error: error.message };
    }
};

// Remove from Cart
export const removeFromCart = async (productId, selectedSize) => {
    try {
        const token = await getToken();
        if (!token) return { error: 'No token found' };
        const res = await fetch(`${BASE_URL}/cart/remove`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
                'x-auth-token': token
            },
            body: JSON.stringify({ productId, selectedSize })
        });
        return await res.json();
    } catch (error) {
        return { error: error.message };
    }
};

// Orders APIs
// place order
export const placeOrder = async (address, paymentMethod, cartItems) => {
  try {
    const token = await getToken();
    if (!token) return { error: 'No token found' };
    const res = await fetch(`${BASE_URL}/orders/place`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-auth-token': token
      },
      body: JSON.stringify({ 
        address, 
        paymentMethod,
        items: cartItems.map(item => ({
          productId: item.productId,
          name: item.name,
          price: item.price,
          image: item.image,      // ← yeh add karo
          quantity: item.quantity,
          selectedSize: item.selectedSize
        }))
      })
    });
    return await res.json();
  } catch (error) {
    return { error: error.message };
  }
};

// Get order history
export const fetchOrderHistory = async () => {
    try {
        const token = await getToken();
        if (!token) return { error: 'No token found' };
        const res = await fetch(`${BASE_URL}/orders/history`, {
            headers: { 'x-auth-token': token }
        });
        return await res.json();
    } catch (error) {
        return { error: error.message };
    }
};

// Clear cart after order
export const clearCart = async () => {
    try {
        const token = await getToken();
        if (!token) return { error: 'No token found' };
        const res = await fetch(`${BASE_URL}/cart/clear`, {
            method: 'DELETE',
            headers: { 'x-auth-token': token }
        });
        return await res.json();
    } catch (error) {
        return { error: error.message };
    }
};
