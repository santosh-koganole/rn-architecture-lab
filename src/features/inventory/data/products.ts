export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'iPhone 17',
    category: 'Electronics',
    price: 79900,
    stock: 12,
  },
  {
    id: '2',
    name: 'Samsung Galaxy S25',
    category: 'Electronics',
    price: 74999,
    stock: 4,
  },
  {
    id: '3',
    name: 'Boss Headphones',
    category: 'Accessories',
    price: 8999,
    stock: 0,
  },
  {
    id: '4',
    name: 'Apple Watch',
    category: 'Wearables',
    price: 42999,
    stock: 18,
  },
];