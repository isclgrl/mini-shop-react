import React from 'react';
import { FaShoppingCart, FaStore } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const { cart } = useCart(); // Pedimos el carrito a la nube

  return (
    <nav className="bg-slate-900 text-white py-4 px-6 shadow-md fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* Logo */}
        <div className="flex items-center gap-2 text-2xl font-bold text-cyan-400">
          <FaStore />
          <span>ParfumShop</span>
        </div>

        {/* Botón del Carrito */}
        <Link to="/cart" className="relative cursor-pointer hover:text-cyan-400 transition-colors">
          <FaShoppingCart className="text-3xl" />
          
          {/* El círculo rojo con el número (Solo se muestra si hay cosas) */}
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-bounce">
              {cart.length}
            </span>
          )}
        </Link>

      </div>
    </nav>
  );
};

export default Navbar;