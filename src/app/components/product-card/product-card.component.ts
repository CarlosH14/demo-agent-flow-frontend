import { Component, Input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { Product } from '../../models/product.model';
import { CartService } from '../../services/cart.service';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [RouterLink, MatCardModule, MatButtonModule, MatIconModule, MatChipsModule],
  template: `
    <mat-card class="product-card">
      <div class="product-image-wrapper" [routerLink]="['/product', product.id]">
        <img [src]="product.imageUrl" [alt]="product.name" class="product-image">
        <div class="product-badges">
          @if (product.isNew) { <span class="badge badge-new">Nuevo</span> }
          @if (product.isSale) { <span class="badge badge-sale">Oferta</span> }
        </div>
        <div class="quick-add-overlay">
          <button mat-raised-button color="primary" (click)="quickAdd($event)">
            <mat-icon>shopping_bag</mat-icon> Agregar
          </button>
        </div>
      </div>
      <mat-card-content class="product-info">
        <p class="product-brand">{{ product.brand }}</p>
        <h3 class="product-name" [routerLink]="['/product', product.id]">{{ product.name }}</h3>
        <div class="product-price">
          <span class="price-current">{{ formatPrice(product.price) }}</span>
          @if (product.originalPrice) {
            <span class="price-original">{{ formatPrice(product.originalPrice) }}</span>
            <span class="price-discount">-{{ discount() }}%</span>
          }
        </div>
        <div class="product-rating">
          @for (star of stars(); track $index) {
            <mat-icon class="star" [class.filled]="star">star</mat-icon>
          }
          <span class="review-count">({{ product.reviewCount }})</span>
        </div>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .product-card {
      cursor: pointer;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
      transition: box-shadow 0.3s ease;
    }
    .product-card:hover { box-shadow: 0 8px 24px rgba(0,0,0,0.15); }
    .product-image-wrapper {
      position: relative;
      overflow: hidden;
      padding-top: 120%;
    }
    .product-image {
      position: absolute;
      top: 0; left: 0;
      width: 100%; height: 100%;
      object-fit: cover;
      transition: transform 0.4s ease;
    }
    .product-card:hover .product-image { transform: scale(1.05); }
    .product-badges { position: absolute; top: 12px; left: 12px; display: flex; flex-direction: column; gap: 4px; }
    .badge { padding: 3px 8px; border-radius: 4px; font-size: 0.7rem; font-weight: 600; }
    .badge-new { background: #222; color: #fff; }
    .badge-sale { background: #e53935; color: #fff; }
    .quick-add-overlay {
      position: absolute;
      bottom: 0; left: 0; right: 0;
      padding: 12px;
      background: linear-gradient(transparent, rgba(0,0,0,0.5));
      transform: translateY(100%);
      transition: transform 0.3s ease;
      display: flex;
      justify-content: center;
    }
    .product-card:hover .quick-add-overlay { transform: translateY(0); }
    .product-info { padding: 12px 16px 16px; }
    .product-brand { color: #999; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 4px; }
    .product-name { font-size: 0.95rem; font-weight: 500; margin: 0 0 8px; color: #222; cursor: pointer; }
    .product-name:hover { color: #c49a6c; }
    .product-price { display: flex; align-items: center; gap: 8px; margin-bottom: 6px; }
    .price-current { font-size: 1rem; font-weight: 600; color: #222; }
    .price-original { font-size: 0.85rem; color: #999; text-decoration: line-through; }
    .price-discount { font-size: 0.8rem; color: #e53935; font-weight: 600; }
    .product-rating { display: flex; align-items: center; gap: 2px; }
    .star { font-size: 16px; color: #ddd; }
    .star.filled { color: #f9a825; }
    .review-count { font-size: 0.75rem; color: #999; margin-left: 4px; }
  `]
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;
  private cartService = inject(CartService);
  private productService = inject(ProductService);

  formatPrice(price: number) { return this.productService.formatPrice(price); }

  discount() {
    if (!this.product.originalPrice) return 0;
    return Math.round((1 - this.product.price / this.product.originalPrice) * 100);
  }

  stars() {
    return Array.from({ length: 5 }, (_, i) => i < Math.round(this.product.rating));
  }

  quickAdd(event: Event) {
    event.stopPropagation();
    const size = this.product.sizes[0];
    const color = this.product.colors[0];
    this.cartService.addToCart(this.product, size, color);
  }
}
