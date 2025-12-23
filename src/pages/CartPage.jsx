import React from 'react';
import { useCart } from '../context/CartContext';
import { FaTrash, FaArrowLeft } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const CartPage = () => {
  const { cart, removeFromCart, clearCart } = useCart();

  // Usamos .reduce() para sumar todos los precios. Es una función avanzada de JS.
  const total = cart.reduce((acc, item) => acc + item.price, 0);

  if (cart.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold mb-4">Tu carrito está vacío 😢</h2>
        <Link to="/" className="text-cyan-600 hover:underline">Volver a la tienda</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-24 px-4">
      <h1 className="text-3xl font-bold mb-8">Tu Carrito de Compras</h1>
      
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {cart.map((item, index) => (
          // Usamos index aquí como key temporal porque pueden haber productos repetidos
          <div key={index} className="flex items-center justify-between p-6 border-b border-gray-100 last:border-0">
            <div className="flex items-center gap-4">
              <img src={item.img} alt={item.name} className="w-16 h-16 object-cover rounded-md" />
              <div>
                <h3 className="font-bold text-slate-800">{item.name}</h3>
                <p className="text-gray-500 text-sm">Cantidad: 1</p>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <span className="font-bold text-lg">${item.price}</span>
              <button 
                onClick={() => removeFromCart(item.id)}
                className="text-red-400 hover:text-red-600 transition-colors"
              >
                <FaTrash />
              </button>
            </div>
          </div>
        ))}

        {/* Resumen de pago */}
        <div className="bg-gray-50 p-6 flex justify-between items-center">
          <button 
            onClick={clearCart}
            className="text-red-500 text-sm hover:underline"
          >
            Vaciar Carrito
          </button>
          
          <div className="text-right">
            <p className="text-gray-500">Total a pagar:</p>
            <p className="text-3xl font-bold text-slate-900">${total}</p>
          </div>
        </div>
      </div>
      
      <div className="mt-8 flex justify-between">
        <Link to="/" className="flex items-center gap-2 text-gray-600 hover:text-cyan-600">
           <FaArrowLeft /> Seguir comprando
        </Link>
        <button className="bg-cyan-500 text-white px-8 py-3 rounded-lg font-bold hover:bg-cyan-600 shadow-lg">
          Pagar Ahora
        </button>
      </div>

    </div>
  );
};

export default CartPage;