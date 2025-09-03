import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Homepage from './pages/Homepage';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import SupabaseTest from './pages/SupabaseTest';
import ProductPage from './pages/ProductPage';

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/product" element={<ProductPage />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/supabase-test" element={<SupabaseTest />} />
          </Routes>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;