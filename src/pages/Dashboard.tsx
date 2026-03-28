import type { Product } from '../types';

export default function Dashboard({ products }: { products: Product[] }) {
  
  const totalItems = products.length;

  const totalValue = products.reduce((sum, product) => sum + (product.price * product.quantity), 0);

  const outOfStock = products.filter(product => product.quantity === 0).length;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Dashboard สรุปภาพรวม</h1>
      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 bg-blue-100 rounded-lg shadow">
          <h2 className="text-gray-600">จำนวนรายการสินค้า</h2>
          <p className="text-3xl font-bold">{totalItems} ชนิด</p>
        </div>
        <div className="p-4 bg-green-100 rounded-lg shadow">
          <h2 className="text-gray-600">มูลค่ารวมของสต๊อก</h2>
          <p className="text-3xl font-bold">฿{totalValue.toLocaleString()}</p>
        </div>
        <div className="p-4 bg-red-100 rounded-lg shadow">
          <h2 className="text-gray-600">สินค้าที่ของหมด</h2>
          <p className="text-3xl font-bold text-red-600">{outOfStock} รายการ</p>
        </div>
      </div>
    </div>
  );
}