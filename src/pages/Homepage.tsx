import React from 'react';
import { ChevronDown } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const Homepage: React.FC = () => {
  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-purple-600 to-indigo-800 text-white py-20 lg:py-32">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Koleksi Fashion Eksklusif
            <br />
            <span className="text-yellow-400">Hanya di ZIIStore</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
            Pakaian berkualitas premium untuk melengkapi gaya Anda. Pesan sekarang dan tampil stylish dengan koleksi terbaru kami.
          </p>
          <button
            onClick={scrollToProducts}
            className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-4 px-8 rounded-lg text-lg transition-colors duration-200 inline-flex items-center"
          >
            Lihat Koleksi Fashion
            <ChevronDown className="ml-2 w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Koleksi Fashion Kami
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Koleksi pakaian eksklusif dengan berbagai gaya dan model dari brand terpercaya.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-indigo-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">ZIIStore</h3>
              <p className="text-indigo-200">
                Menyajikan koleksi fashion terbaik dengan kualitas premium dan desain yang stylish.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Kontak Kami</h4>
              <div className="space-y-2 text-indigo-200">
                <p>📞 082241601591</p>
                <p>📸 @ziifakhraa_</p>
                <p>📍 Indonesia</p>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Jam Toko</h4>
              <div className="space-y-2 text-indigo-200">
                <p>Senin - Jumat: 10:00 - 18:00</p>
                <p>Sabtu - Minggu: 11:00 - 16:00</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-indigo-800 mt-8 pt-8 text-center text-indigo-200">
            <p>&copy; 2025 ZIIStore. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Homepage;