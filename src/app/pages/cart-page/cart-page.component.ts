import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { CartService } from '../../services/cart.service';
import { ProductService } from '../../services/product.service';
import { CartItem } from '../../models/cart-item.model';

@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [RouterLink, MatButtonModule, MatIconModule, MatDividerModule],
  template: `
    <div class="cart-page">
      <h1 class="cart-title">Mi Carrito ({{ cartService.cartCount() }})</h1>

      @if (cartItems().length === 0) {
        <div class="empty-cart">
          <mat-icon>shopping_bag</mat-icon>
          <h2>Tu carrito está vacío</h2>
          <p>Agrega productos desde nuestro catálogo</p>
          <a routerLink="/catalog" mat-raised-button class="shop-btn">Ir al Catálogo</a>
        </div>
      } @else {
        <div class="cart-layout">
          <div class="cart-items">
            @for (item of cartItems(); track item.product.id) {
              <div class="cart-item">
                <img [src]="item.product.imageUrl" [alt]="item.product.name" class="item-image">
                <div class="item-details">
                  <p class="item-brand">{{ item.product.brand }}</p>
                  <h3 class="item-name">{{ item.product.name }}</h3>
                  <p class="item-meta">Talla: {{ item.selectedSize }} · Color: {{ item.selectedColor }}</p>
                  <div class="item-actions">
                    <div class="quantity-selector">
                      <button mat-icon-button (click)="updateQty(item, -1)"><mat-icon>remove</mat-icon></button>
                      <span>{{ item.quantity }}</span>
                      <button mat-icon-button (click)="updateQty(item, 1)"><mat-icon>add</mat-icon></button>
                    </div>
                    <button mat-button color="warn" (click)="remove(item)">
                      <mat-icon>delete_outline</mat-icon> Eliminar
                    </button>
                  </div>
                </div>
                <div class="item-price">
                  <span class="price">{{ format(item.product.price * item.quantity) }}</span>
                  @if (item.quantity > 1) {
                    <span class="unit-price">{{ format(item.product.price) }} c/u</span>
                  }
                </div>
              </div>
              <mat-divider></mat-divider>
            }
          </div>

          <div class="cart-summary">
            <h2>Resumen del Pedido</h2>
            <div class="summary-row">
              <span>Subtotal</span>
              <span>{{ format(cartService.cartTotal()) }}</span>
            </div>
            <div class="summary-row">
              <span>Envío</span>
              <span class="free">{{ cartService.cartTotal() >= 200000 ? 'Gratis' : format(15000) }}</span>
            </div>
            <mat-divider></mat-divider>
            <div class="summary-row total">
              <span>Total</span>
              <span>{{ format(orderTotal()) }}</span>
            </div>
            <button mat-raised-button class="checkout-btn">
              <mat-icon>lock</mat-icon> Proceder al Pago
            </button>
            <a routerLink="/catalog" mat-button class="continue-btn">Seguir comprando</a>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .cart-page { max-width: 1200px; margin: 0 auto; padding: 40px 60px; }
    .cart-title { font-family: 'Playfair Display', serif; font-size: 2rem; color: #222; margin: 0 0 32px; }
    .empty-cart { text-align: center; padding: 80px 0; color: #999; }
    .empty-cart mat-icon { font-size: 64px; width: 64px; height: 64px; color: #ddd; }
    .empty-cart h2 { margin: 16px 0 8px; color: #555; }
    .shop-btn { background: #222 !important; color: #fff !important; margin-top: 24px; border-radius: 0 !important; }
    .cart-layout { display: grid; grid-template-columns: 1fr 360px; gap: 48px; }
    .cart-item { display: flex; gap: 20px; padding: 24px 0; }
    .item-image { width: 100px; height: 130px; object-fit: cover; border-radius: 8px; }
    .item-details { flex: 1; }
    .item-brand { color: #999; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 4px; }
    .item-name { font-size: 1rem; font-weight: 500; color: #222; margin: 0 0 6px; }
    .item-meta { color: #999; font-size: 0.85rem; margin: 0 0 12px; }
    .item-actions { display: flex; align-items: center; gap: 16px; }
    .quantity-selector { display: flex; align-items: center; gap: 8px; border: 1px solid #ddd; border-radius: 4px; padding: 2px 8px; }
    .item-price { text-align: right; }
    .price { font-size: 1.1rem; font-weight: 600; color: #222; }
    .unit-price { display: block; color: #999; font-size: 0.8rem; }
    .cart-summary {
      background: #faf8f5;
      border-radius: 12px;
      padding: 28px;
      height: fit-content;
      position: sticky;
      top: 80px;
    }
    .cart-summary h2 { font-family: 'Playfair Display', serif; font-size: 1.3rem; margin: 0 0 24px; }
    .summary-row { display: flex; justify-content: space-between; padding: 10px 0; font-size: 0.9rem; color: #555; }
    .summary-row.total { font-weight: 700; font-size: 1.1rem; color: #222; padding: 16px 0; }
    .free { color: #4caf50; font-weight: 600; }
    .checkout-btn { background: #222 !important; color: #fff !important; width: 100%; margin: 20px 0 12px; border-radius: 0 !important; height: 48px !important; }
    .continue-btn { width: 100%; color: #555 !important; }
    @media (max-width: 900px) {
      .cart-page { padding: 24px; }
      .cart-layout { grid-template-columns: 1fr; }
    }
  `]
})
export class CartPageComponent {
  cartService = inject(CartService);
  private productService = inject(ProductService);

  cartItems = this.cartService.cartItems;

  format(price: number) { return this.productService.formatPrice(price); }

  orderTotal() {
    const total = this.cartService.cartTotal();
    return total + (total >= 200000 ? 0 : 15000);
  }

  updateQty(item: CartItem, delta: number) {
    this.cartService.updateQuantity(item, item.quantity + delta);
  }

  remove(item: CartItem) {
    this.cartService.removeFromCart(item);
  }
}
