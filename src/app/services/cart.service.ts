import { Injectable, signal, computed } from '@angular/core';
import { CartItem } from '../models/cart-item.model';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private items = signal<CartItem[]>([]);

  cartItems = this.items.asReadonly();
  cartCount = computed(() => this.items().reduce((sum, item) => sum + item.quantity, 0));
  cartTotal = computed(() => this.items().reduce((sum, item) => sum + item.product.price * item.quantity, 0));

  addToCart(product: Product, size: string, color: string, quantity = 1): void {
    const existing = this.items().find(
      i => i.product.id === product.id && i.selectedSize === size && i.selectedColor === color
    );
    if (existing) {
      this.items.update(items =>
        items.map(i =>
          i === existing ? { ...i, quantity: i.quantity + quantity } : i
        )
      );
    } else {
      this.items.update(items => [...items, { product, quantity, selectedSize: size, selectedColor: color }]);
    }
  }

  removeFromCart(item: CartItem): void {
    this.items.update(items => items.filter(i => i !== item));
  }

  updateQuantity(item: CartItem, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(item);
      return;
    }
    this.items.update(items =>
      items.map(i => i === item ? { ...i, quantity } : i)
    );
  }

  clearCart(): void {
    this.items.set([]);
  }
}
