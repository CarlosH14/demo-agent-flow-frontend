import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Product, Category } from '../models/product.model';

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Blusa Floral Primavera',
    brand: 'StyleHub',
    price: 59900,
    originalPrice: 89900,
    category: 'women',
    subcategory: 'tops',
    description: 'Blusa de lino con estampado floral, perfecta para el verano. Corte holgado y transpirable.',
    imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400',
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400',
      'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Blanco', 'Rosa', 'Azul Cielo'],
    rating: 4.5,
    reviewCount: 128,
    isNew: false,
    isSale: true,
    stock: 25
  },
  {
    id: 2,
    name: 'Jeans Skinny Premium',
    brand: 'DenimCo',
    price: 129900,
    category: 'women',
    subcategory: 'pants',
    description: 'Jeans de corte skinny con tela premium stretch. Cintura alta, muy cómodos para uso diario.',
    imageUrl: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400',
    images: [
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400',
      'https://images.unsplash.com/photo-1542840843-3349a0f9d714?w=400'
    ],
    sizes: ['24', '26', '28', '30', '32'],
    colors: ['Azul Oscuro', 'Negro', 'Gris'],
    rating: 4.8,
    reviewCount: 342,
    isNew: false,
    isSale: false,
    stock: 40
  },
  {
    id: 3,
    name: 'Blazer Ejecutivo',
    brand: 'StyleHub',
    price: 189900,
    category: 'women',
    subcategory: 'jackets',
    description: 'Blazer de corte moderno, ideal para ambientes de trabajo o salidas formales. Tela de alta calidad.',
    imageUrl: 'https://images.unsplash.com/photo-1594938298603-c8148c4b58c4?w=400',
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4b58c4?w=400'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Negro', 'Beige', 'Azul Marino'],
    rating: 4.7,
    reviewCount: 89,
    isNew: true,
    isSale: false,
    stock: 15
  },
  {
    id: 4,
    name: 'Vestido Midi Elegante',
    brand: 'Elegance',
    price: 149900,
    originalPrice: 199900,
    category: 'women',
    subcategory: 'dresses',
    description: 'Vestido midi de corte A-line en tela satinada. Perfecto para eventos especiales.',
    imageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400',
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400',
      'https://images.unsplash.com/photo-1572804013427-4d7ca7268217?w=400'
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Negro', 'Rojo', 'Esmeralda'],
    rating: 4.9,
    reviewCount: 215,
    isNew: false,
    isSale: true,
    stock: 8
  },
  {
    id: 5,
    name: 'Camisa Oxford Clásica',
    brand: 'MenStyle',
    price: 89900,
    category: 'men',
    subcategory: 'shirts',
    description: 'Camisa Oxford de algodón 100%, corte regular. Versátil para casual o formal.',
    imageUrl: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400',
    images: [
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Blanco', 'Azul Claro', 'Gris'],
    rating: 4.6,
    reviewCount: 176,
    isNew: false,
    isSale: false,
    stock: 50
  },
  {
    id: 6,
    name: 'Chaqueta Cuero Sintético',
    brand: 'UrbanWear',
    price: 239900,
    category: 'men',
    subcategory: 'jackets',
    description: 'Chaqueta de cuero sintético de alta calidad. Estilo urbano con forro interior.',
    imageUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400',
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400',
      'https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=400'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Negro', 'Café'],
    rating: 4.4,
    reviewCount: 93,
    isNew: true,
    isSale: false,
    stock: 20
  },
  {
    id: 7,
    name: 'Bolso Tote de Cuero',
    brand: 'LuxeBags',
    price: 179900,
    originalPrice: 249900,
    category: 'accessories',
    subcategory: 'bags',
    description: 'Bolso tote espacioso en cuero genuino. Con compartimentos internos y cremallera de seguridad.',
    imageUrl: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400'
    ],
    sizes: ['Único'],
    colors: ['Camel', 'Negro', 'Borgoña'],
    rating: 4.8,
    reviewCount: 267,
    isNew: false,
    isSale: true,
    stock: 12
  },
  {
    id: 8,
    name: 'Sneakers Urbanos',
    brand: 'StepUp',
    price: 159900,
    category: 'shoes',
    subcategory: 'sneakers',
    description: 'Sneakers de diseño moderno con suela de goma antideslizante. Cómodos para uso diario.',
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400'
    ],
    sizes: ['36', '37', '38', '39', '40', '41', '42'],
    colors: ['Blanco', 'Negro', 'Gris'],
    rating: 4.7,
    reviewCount: 401,
    isNew: true,
    isSale: false,
    stock: 35
  },
  {
    id: 9,
    name: 'Collar Perlas Modernas',
    brand: 'Bijou',
    price: 45900,
    category: 'accessories',
    subcategory: 'jewelry',
    description: 'Collar con perlas sintéticas de alta calidad. Cierre de plata bañada.',
    imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400',
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400'
    ],
    sizes: ['Único'],
    colors: ['Blanco Perla', 'Rosado'],
    rating: 4.3,
    reviewCount: 54,
    isNew: false,
    isSale: false,
    stock: 30
  },
  {
    id: 10,
    name: 'Pantalón Chino Slim',
    brand: 'MenStyle',
    price: 99900,
    category: 'men',
    subcategory: 'pants',
    description: 'Pantalón chino de corte slim fit. Tela de algodón con elastano para mayor comodidad.',
    imageUrl: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400',
    images: [
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400'
    ],
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Beige', 'Kaki', 'Azul Marino'],
    rating: 4.5,
    reviewCount: 143,
    isNew: false,
    isSale: false,
    stock: 28
  },
  {
    id: 11,
    name: 'Botas Ankle Chelsea',
    brand: 'StepUp',
    price: 199900,
    originalPrice: 269900,
    category: 'shoes',
    subcategory: 'boots',
    description: 'Botas Chelsea de cuero sintético con elástico lateral. Versátiles para múltiples ocasiones.',
    imageUrl: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=400',
    images: [
      'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=400'
    ],
    sizes: ['35', '36', '37', '38', '39', '40'],
    colors: ['Negro', 'Café'],
    rating: 4.6,
    reviewCount: 188,
    isNew: false,
    isSale: true,
    stock: 18
  },
  {
    id: 12,
    name: 'Camiseta Básica Pack x3',
    brand: 'BasicWear',
    price: 69900,
    category: 'men',
    subcategory: 'tshirts',
    description: 'Pack de 3 camisetas básicas de algodón peinado. Cuello redondo, corte regular.',
    imageUrl: 'https://images.unsplash.com/photo-1527719327859-c6ce80353573?w=400',
    images: [
      'https://images.unsplash.com/photo-1527719327859-c6ce80353573?w=400'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Blanco/Gris/Negro'],
    rating: 4.4,
    reviewCount: 312,
    isNew: false,
    isSale: false,
    stock: 100
  }
];

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  getProducts(category?: Category): Observable<Product[]> {
    if (!category || category === 'all') {
      return of(PRODUCTS);
    }
    return of(PRODUCTS.filter(p => p.category === category));
  }

  getProductById(id: number): Observable<Product | undefined> {
    return of(PRODUCTS.find(p => p.id === id));
  }

  getFeaturedProducts(): Observable<Product[]> {
    return of(PRODUCTS.filter(p => p.isNew || p.isSale).slice(0, 4));
  }

  searchProducts(query: string): Observable<Product[]> {
    const q = query.toLowerCase();
    return of(PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    ));
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(price);
  }
}
