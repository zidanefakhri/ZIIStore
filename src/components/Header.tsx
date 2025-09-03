import React from 'react';
import { ShoppingCart, Phone, Instagram, Database, PlusCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNavigate, useLocation } from 'react-router-dom';

const Header: React.FC = () => {
  const { state } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <header className="bg-white shadow-sm border-b border-purple-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div 
            className="flex items-center cursor-pointer" 
            onClick={() => navigate('/')}
          >
            <h1 className="text-2xl font-bold text-purple-600">ZIIStore</h1>
            <span className="ml-2 text-sm text-gray-600 hidden sm:block">
              Fashion Store
            </span>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-1" />
                <span>082241601591</span>
              </div>
              <div className="flex items-center">
                <Instagram className="w-4 h-4 mr-1" />
                <span>@ziifakhraa_</span>
              </div>
              <div 
                className="flex items-center cursor-pointer hover:text-purple-600 transition-colors"
                onClick={() => navigate('/supabase-test')}
              >
                <Database className="w-4 h-4 mr-1" />
                <span>Cek Koneksi</span>
              </div>
              <div 
                className="flex items-center cursor-pointer hover:text-purple-600 transition-colors"
                onClick={() => navigate('/product')}
              >
                <PlusCircle className="w-4 h-4 mr-1" />
                <span>Tambah Pakaian</span>
              </div>
            </div>
            
            {location.pathname !== '/checkout' && (
              <button
                onClick={() => navigate('/checkout')}
                className="relative flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                <span className="hidden sm:inline">Keranjang</span>
                {state.items.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-purple-400 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-semibold">
                    {state.items.reduce((total, item) => total + item.quantity, 0)}
                  </span>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;