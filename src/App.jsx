import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './Layout/Navbar';
import ProductList from './components/ProductList';
import CartPage from './pages/CartPage';

const App = () => {

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
        
      </div>
    </BrowserRouter>
  );
}

export default App;