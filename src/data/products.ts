import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Premium Wireless Headphones',
    price: 299.99,
    originalPrice: 399.99,
    image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=500',
    images: [
      'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=500',
      'https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=500'
    ],
    category: 'Electronics',
    description: 'Experience premium sound quality with these wireless headphones featuring active noise cancellation and 30-hour battery life.',
    features: ['Active Noise Cancellation', '30-hour battery', 'Bluetooth 5.0', 'Premium materials'],
    rating: 4.8,
    reviews: 1247,
    inStock: true,
    brand: 'AudioTech'
  },
  {
    id: '2',
    name: 'Smart Fitness Watch',
    price: 199.99,
    image: 'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=500',
    images: [
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=500'
    ],
    category: 'Electronics',
    description: 'Track your fitness goals with this advanced smartwatch featuring heart rate monitoring, GPS, and water resistance.',
    features: ['Heart Rate Monitor', 'GPS Tracking', 'Water Resistant', '7-day battery'],
    rating: 4.6,
    reviews: 892,
    inStock: true,
    brand: 'FitTech'
  },
  {
    id: '3',
    name: 'Minimalist Desk Lamp',
    price: 89.99,
    image: 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=500',
    images: [
      'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=500'
    ],
    category: 'Home',
    description: 'Elegant minimalist desk lamp with adjustable brightness and USB charging port. Perfect for modern workspaces.',
    features: ['Adjustable brightness', 'USB charging port', 'Touch controls', 'LED technology'],
    rating: 4.7,
    reviews: 543,
    inStock: true,
    brand: 'ModernLight'
  },
  {
    id: '4',
    name: 'Organic Cotton T-Shirt',
    price: 39.99,
    image: 'https://images.pexels.com/photos/769749/pexels-photo-769749.jpeg?auto=compress&cs=tinysrgb&w=500',
    images: [
      'https://images.pexels.com/photos/769749/pexels-photo-769749.jpeg?auto=compress&cs=tinysrgb&w=500'
    ],
    category: 'Fashion',
    description: 'Comfortable organic cotton t-shirt with a relaxed fit. Made from sustainably sourced materials.',
    features: ['100% Organic Cotton', 'Relaxed Fit', 'Machine Washable', 'Sustainable'],
    rating: 4.5,
    reviews: 324,
    inStock: true,
    brand: 'EcoWear'
  },
  {
    id: '5',
    name: 'Professional Camera',
    price: 1299.99,
    originalPrice: 1499.99,
    image: 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=500',
    images: [
      'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=500'
    ],
    category: 'Electronics',
    description: 'Professional-grade camera with 24MP sensor, 4K video recording, and advanced autofocus system.',
    features: ['24MP Sensor', '4K Video', 'Advanced Autofocus', 'Weather Sealed'],
    rating: 4.9,
    reviews: 756,
    inStock: true,
    brand: 'PhotoPro'
  },
  {
    id: '6',
    name: 'Ergonomic Office Chair',
    price: 459.99,
    image: 'https://images.pexels.com/photos/586302/pexels-photo-586302.jpeg?auto=compress&cs=tinysrgb&w=500',
    images: [
      'https://images.pexels.com/photos/586302/pexels-photo-586302.jpeg?auto=compress&cs=tinysrgb&w=500'
    ],
    category: 'Home',
    description: 'Ergonomic office chair with lumbar support, adjustable height, and breathable mesh back.',
    features: ['Lumbar Support', 'Adjustable Height', 'Breathable Mesh', '10-year warranty'],
    rating: 4.4,
    reviews: 432,
    inStock: true,
    brand: 'ComfortSeating'
  }
];

export const categories = ['All', 'Electronics', 'Fashion', 'Home'];