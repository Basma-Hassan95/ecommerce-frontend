import React, { createContext, useState, useContext } from 'react';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState([]);

  // Add to wishlist
  const addToWishlist = (product) => {
    setWishlistItems((prev) => {
      // Check if already in wishlist using _id
      if (prev.find(item => item._id === product._id)) {
        return prev; // already hai to kuch mat karo
      }
      return [...prev, product];
    });
  };

  // Remove from wishlist
  const removeFromWishlist = (id) => {
    setWishlistItems((prev) => prev.filter(item => item._id !== id));
  };

  // Check if item is in wishlist
  const isInWishlist = (id) => {
    return wishlistItems.some(item => item._id === id);
  };

  return (
    <WishlistContext.Provider value={{ wishlistItems, addToWishlist, removeFromWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) throw new Error('useWishlist must be used within WishlistProvider');
  return context;
};