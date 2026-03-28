import { useState } from 'react';
import type { Product } from '../types';

interface Props {
  products: Product[];
  addProduct: (name: string, price: number, qty: number) => void;
  updateQuantity: (id: number, amount: number) => void;
  deleteProduct: (id: number) => void;
}

export default function Products({ products, addProduct, updateQuantity, deleteProduct }: Props) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');
  
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); 
    if (!name || !price || !quantity) return;
    
    addProduct(name, Number(price), Number(quantity));
    
    setName(''); setPrice(''); setQuantity('');
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">จัดการสินค้า</h1>

      <form onSubmit={handleSubmit} className="mb-6 p-4 bg-gray-50 rounded-lg shadow flex gap-2">
        <input 
          type="text" placeholder="ชื่อสินค้า" value={name} onChange={e => setName(e.target.value)}
          className="border p-2 rounded flex-1"
        />
        <input 
          type="number" placeholder="ราคา" value={price} onChange={e => setPrice(e.target.value)}
          className="border p-2 rounded w-24" min="0"
        />
        <input 
          type="number" placeholder="จำนวนเริ่มต้น" value={quantity} onChange={e => setQuantity(e.target.value)}
          className="border p-2 rounded w-32" min="0"
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          เพิ่มสินค้า
        </button>
      </form>

      <input 
        type="text" placeholder="🔍 ค้นหาสินค้า..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
        className="border p-2 rounded w-full mb-4"
      />

      <div className="grid gap-4">
        {filteredProducts.map(product => (
          <div key={product.id} className={`p-4 rounded-lg shadow flex justify-between items-center ${product.quantity === 0 ? 'bg-red-50 border border-red-200' : 'bg-white'}`}>
            <div>
              <h3 className="text-lg font-bold">
                {product.name} 
                {product.quantity === 0 && <span className="ml-2 text-sm text-red-500 bg-red-100 px-2 py-1 rounded">สินค้าหมด</span>}
              </h3>
              <p className="text-gray-600">ราคา: ฿{product.price}</p>
              <p className="font-semibold">คงเหลือ: {product.quantity} ชิ้น</p>
            </div>
            
            <div className="flex gap-2">
              <button onClick={() => updateQuantity(product.id, -1)} className="bg-gray-200 px-3 py-1 rounded font-bold">-</button>
              <button onClick={() => updateQuantity(product.id, 1)} className="bg-gray-200 px-3 py-1 rounded font-bold">+</button>
              <button onClick={() => deleteProduct(product.id)} className="bg-red-500 text-white px-3 py-1 rounded ml-4 hover:bg-red-600">ลบ</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}