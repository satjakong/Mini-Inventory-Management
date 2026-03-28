import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useInventory } from './hooks/useInventory';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';

function App() {
  const { products, addProduct, updateQuantity, deleteProduct } = useInventory();

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100 text-gray-800">
        
        <nav className="bg-white shadow p-4 flex gap-4">
          <Link to="/" className="text-blue-600 font-bold hover:underline">Dashboard</Link>
          <Link to="/products" className="text-blue-600 font-bold hover:underline">จัดการสินค้า</Link>
        </nav>

        <main className="max-w-4xl mx-auto mt-6 bg-white rounded-lg shadow-sm">
          <Routes>
            <Route path="/" element={<Dashboard products={products} />} />
            <Route path="/products" element={
              <Products 
                products={products} 
                addProduct={addProduct} 
                updateQuantity={updateQuantity} 
                deleteProduct={deleteProduct} 
              />
            } />
          </Routes>
        </main>

      </div>
    </BrowserRouter>
  );
}

export default App;