import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Home.jsx';
import Productpage from './Productpage.jsx';
import Wishlist from './Wishlist.jsx';
import Cart from './Cart.jsx';

function App() {
  const [cart, setCart] = useState([]);
  const [isCart, setIscart] = useState(false);

  const [wishlist, setWishlist] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleProductClick = (product) => {
    setSelectedProduct(product);
  };

  const toggleWishlist = (product) => {
    const isExit = wishlist.find((item) => item.id === product.id);
    if(isExit) {
      setWishlist(wishlist.filter((item) => item.id !== product.id));
    } else {
      setWishlist([...wishlist, product]);
    }
  }

  const cartOpen = () => setIscart(!isCart);

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
    setIscart(true);
  };

  const increaseQuantity = (id) => {
    setCart(cart.map(item => item.id === id ? { ...item, quantity: item.quantity + 1 } : item));
  };

  const decreaseQuantity = (id) => {
    const item = cart.find(i => i.id === id);
    if (item && item.quantity > 1) {
      setCart(cart.map(i => i.id === id ? { ...i, quantity: i.quantity - 1 } : i));
    } else {
      removeItem(id);
    }
  };

  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const cartProps = { cart, increaseQuantity, decreaseQuantity, removeItem, isCart, cartOpen, addToCart, wishlist, toggleWishlist, selectedProduct, handleProductClick };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home {...cartProps} />} />
        <Route path="/products" element={<Productpage {...cartProps} />} />
        <Route path="/wishlist" element={<Wishlist {...cartProps} />} />
        <Route path="/cart" element={<Cart {...cartProps} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;