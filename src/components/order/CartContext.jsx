import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

const parsePrice = (price) => {
  return parseFloat(price.toString().replace(/[^\d.]/g, ''), 10);
};

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    const storedCart = localStorage.getItem('cart');
    return storedCart ? JSON.parse(storedCart) : [];
  });
  const [pendingCheckout, setPendingCheckout] = useState(false);

  const addItem = (item) => {
    setItems(prevItems => {
      const existingItemIndex = prevItems.findIndex(i => i.id === item.id);
      if (existingItemIndex >= 0) {
        const updatedItems = [...prevItems];
        updatedItems[existingItemIndex] = {
          ...updatedItems[existingItemIndex],
          quantity: updatedItems[existingItemIndex].quantity + 1
        };
        localStorage.setItem('cart', JSON.stringify(updatedItems));
        return updatedItems;
      } else {
        const newItem = { ...item, quantity: 1 };
        const updatedItems = [...prevItems, newItem];
        localStorage.setItem('cart', JSON.stringify(updatedItems));
        return updatedItems;
      }
    });
  };

  const removeItem = (id) => {
    setItems(prevItems => {
      const updatedItems = prevItems.filter(item => item.id !== id);
      localStorage.setItem('cart', JSON.stringify(updatedItems));
      return updatedItems;
    });
  };

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeItem(id);
      return;
    }

    setItems(prevItems => {
      const updatedItems = prevItems.map(item =>
        item.id === id ? { ...item, quantity } : item
      );
      localStorage.setItem('cart', JSON.stringify(updatedItems));
      return updatedItems;
    });
  };

  const clearCart = () => {
    setItems([]);
    localStorage.removeItem('cart');
  };

  const totalPrice = () => {
    return items.reduce((total, item) => {
      const price = parsePrice(item.price);
      return total + (price * item.quantity);
    }, 0);
  };

  const formatTotal = (total) => `${total.toFixed(0)} ₴`;

  const totalItems = () => {
    return items.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <CartContext.Provider value={{
      items,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      totalPrice,
      totalItems,
      formatTotal,
      pendingCheckout,
      setPendingCheckout
    }}>
      {children}
    </CartContext.Provider>
  );
};
