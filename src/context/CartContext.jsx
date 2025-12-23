import { createContext, useState, useContext } from 'react';

// 1. Creamos el "Contexto" (La nube vacía)
const CartContext = createContext();

// 2. Creamos un "Hook personalizado" para usar la nube fácilmente
// (Así no tenemos que escribir useContext(CartContext) en todos lados)
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart debe usarse dentro de un CartProvider");
  return context;
};

// 3. El componente "Proveedor" (El que envuelve a la App y tiene los datos)
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]); // Aquí viven los productos del carrito

  // Función para agregar al carrito
  const addToCart = (product) => {
    // Agregamos el nuevo producto a la lista que ya existía
    setCart([...cart, product]); 
    console.log("Producto agregado:", product); // Para ver en consola si funciona
  };

  // Función para vaciar el carrito (útil para después)
  const clearCart = () => setCart([]);

  // Función para borrar un producto específico por su ID
  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  // Aquí empaquetamos todo lo que queremos compartir con la App
  const value = {
    cart,
    addToCart,
    clearCart,
    removeFromCart
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};