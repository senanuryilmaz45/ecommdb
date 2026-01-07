import React from "react";
import AllProducts from "./pages/AllProducts";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Checkout from "./pages/Checkout";
import ProductDetail from "./pages/ProductDetail";
import About from "./pages/About"; 
import Factory from "./pages/Factory"; 
import { CartProvider } from "./context/CartContext";
import PaymentPage from './pages/PaymentPage';
import Contact from './pages/Contact'; 
import "./App.css";

function App() {
  return (
    <CartProvider>
      <Header />
      <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/products" element={<AllProducts />} /> 
  <Route path="/products/:id" element={<ProductDetail />} />
  <Route path="/checkout" element={<Checkout />} />
  <Route path="/about" element={<About />} />
  <Route path="/factory" element={<Factory />} />
  <Route path="/payment" element={<PaymentPage />} />
  <Route path="/contact" element={<Contact />} /> 
</Routes>
    </CartProvider>
  );
}

export default App;