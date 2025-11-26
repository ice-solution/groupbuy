import React, { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // Load from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, price, eventId = null, eventLocation = null) => {
    setCartItems(prev => {
      // Check if item exists (same product AND same event source)
      const existingItem = prev.find(item => 
        item.product._id === product._id && item.eventId === eventId
      );

      if (existingItem) {
        return prev.map(item => 
          (item.product._id === product._id && item.eventId === eventId)
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prev, { 
          product, 
          quantity: 1, 
          price: Number(price), 
          eventId, 
          eventLocation 
        }];
      }
    });
    alert('已加入購物車！');
  };

  const removeFromCart = (productId, eventId) => {
    setCartItems(prev => prev.filter(item => !(item.product._id === productId && item.eventId === eventId)));
  };

  const updateQuantity = (productId, eventId, qty) => {
    setCartItems(prev => prev.map(item => 
      (item.product._id === productId && item.eventId === eventId)
        ? { ...item, quantity: Math.max(1, qty) }
        : item
    ));
  };

  const clearCart = () => setCartItems([]);

  const totalAmount = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider value={{ 
      cartItems, 
      addToCart, 
      removeFromCart, 
      updateQuantity,
      clearCart,
      totalAmount,
      totalItems
    }}>
      {children}
    </CartContext.Provider>
  );
};

