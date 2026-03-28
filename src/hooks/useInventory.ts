import { useState } from 'react';
import type { Product } from '../types';

export function useInventory() {
  const [products, setProducts] = useState<Product[]>([]);

  const addProduct = (name: string, price: number, quantity: number) => {
    const newProduct: Product = {
      id: Date.now(),
      name,
      price,
      quantity
    };
    setProducts([...products, newProduct]);
  };

  const updateQuantity = (id: number, amount: number) => {
    setProducts(products.map(product => {
      if (product.id === id) {
        const newQuantity = product.quantity + amount;
        return { ...product, quantity: newQuantity < 0 ? 0 : newQuantity };
      }
      return product;
    }));
  };


  const deleteProduct = (id: number) => {
    setProducts(products.filter(product => product.id !== id));
  };

  return { products, addProduct, updateQuantity, deleteProduct };
}