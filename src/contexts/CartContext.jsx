import React, { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems] = useState([]);

  // Cart disabled in this phase (no commerce).
  const addToCart = () => {
    alert("La tienda en línea no está disponible por el momento.");
  };

  const removeFromCart = () => {};
  const clearCart = () => {};
  const getCartCount = () => 0;

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, getCartCount, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};
