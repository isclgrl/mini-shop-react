import React from 'react';
import { useCart } from '../context/CartContext';
import { FaPlus } from 'react-icons/fa';

// Datos falsos para probar (simulando una API)
const products = [
  { id: 1, name: "Auriculares Gamer", price: 1500, img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80" },
  { id: 2, name: "Teclado Mecánico", price: 2300, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzXxItMFMJHeDDoQkHuMiKlY2s6FXENwNnjQ&s" },
  { id: 3, name: "Mouse Inalámbrico", price: 800, img: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&q=80" },
  { id: 4, name: "Monitor 4K", price: 8500, img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80" },
];

const ProductList = () => {
  const { addToCart } = useCart(); // Traemos la función de agregar

  return (
    <div className="max-w-7xl mx-auto py-24 px-4">
      <h2 className="text-3xl font-bold mb-8 text-slate-800">Nuestros Productos</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div key={product.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow border border-gray-100">
            {/* Imagen */}
            <div className="h-48 overflow-hidden">
              <img src={product.img} alt={product.name} className="w-full h-full object-cover hover:scale-110 transition-transform duration-300" />
            </div>
            
            {/* Info */}
            <div className="p-5">
              <h3 className="text-lg font-bold text-slate-900 mb-1">{product.name}</h3>
              <p className="text-gray-500 mb-4 text-sm">Envío Gratis</p>
              
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold text-cyan-600">${product.price}</span>
                <button 
                  onClick={() => addToCart(product)}
                  className="bg-slate-900 text-white p-3 rounded-full hover:bg-cyan-500 transition-colors"
                >
                  <FaPlus />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;