# 🛒 TechShop - React E-commerce (Context API)

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Context API](https://img.shields.io/badge/Context_API-Data_Flow-orange?style=for-the-badge)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=white)

> Mini E-commerce (SPA) funcional que demuestra el manejo de **Estado Global** complejo y lógica de carrito de compras sin depender de librerías externas para el estado (Redux).

## 🔗 Demo en Vivo
👉 **[Ver Tienda Funcionando en Vercel](https://mini-shop-react-seven.vercel.app)**


## 💡 Funcionalidades Clave (Lógica de Negocio)

Este proyecto va más allá del diseño visual, implementando lógica de programación real:

* **🏗️ Estado Global (Context API):** Implementación de un `CartContext` que envuelve la aplicación, permitiendo acceder a los datos del carrito desde cualquier componente sin "prop drilling".
* **🛒 Lógica del Carrito (CRUD):**
    * **Agregar:** Evita duplicados o gestiona cantidades.
    * **Eliminar:** Filtra el array global para remover ítems específicos.
    * **Vaciar:** Resetea el estado global a su valor inicial.
* **🧮 Cálculos en Tiempo Real:** Uso del método `.reduce()` para calcular el precio total dinámicamente cada vez que el carrito cambia.
* **🧭 SPA Routing:** Navegación fluida entre el Catálogo y el Checkout usando **React Router DOM** (sin recargas de página).
* **🔔 UI Reactiva:** El contador del ícono del carrito (badge) se actualiza automáticamente según el estado global.

## 🛠️ Stack Tecnológico

* **Frontend:** React.js 18
* **State Management:** React Context API
* **Routing:** React Router DOM v6
* **Estilos:** Tailwind CSS v3
* **Build Tool:** Vite

## 📂 Estructura del Proyecto

El código está organizado siguiendo buenas prácticas de arquitectura:

src/ ├── components/ # Bloques reutilizables (ProductList, etc.) ├── context/ # Lógica del Estado Global (CartContext) ├── layout/ # Estructuras fijas (Navbar) ├── pages/ # Vistas principales (Home, CartPage) └── main.jsx # Punto de entrada (Provider)


## 👤 Autor

**Luis Gabriel**
---
*Desarrollado como parte de mi portafolio profesional Full Frontend.*