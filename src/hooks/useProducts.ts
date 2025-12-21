import { useEffect, useState } from 'react';
import { Phone } from '../data/dummyData';
import { getProducts } from '../services/productService';


export function useProducts() {
  const [products, setProducts] = useState<Phone[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
   getProducts()
      .then(setProducts)
      .catch(() => setError('Không thể tải sản phẩm'))
      .finally(() => setLoading(false));
  }, []);

  return { products, loading, error };
}
