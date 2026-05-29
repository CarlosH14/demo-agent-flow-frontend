import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDividerModule } from '@angular/material/divider';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [RouterLink, MatButtonModule, MatIconModule, MatChipsModule, MatSnackBarModule, MatDividerModule],
  template: `
    @if (product()) {
      <div class="product-detail">
        <div class="breadcrumb">
          <a routerLink="/">Inicio</a> /
          <a routerLink="/catalog">Catálogo</a> /
          <span>{{ product()!.name }}</span>
        </div>

        <div class="product-layout">
          <!-- Images -->
          <div class="product-images">
            <div class="main-image-wrapper">
              <img [src]="selectedImage()" [alt]="product()!.name" class="main-image">
            </div>
            <div class="thumbnails">
              @for (img of product()!.images; track $index) {
                <img [src]="img" [class.active]="selectedImage() === img"
                     (click)="selectedImage.set(img)" class="thumbnail" [alt]="product()!.name">
              }
            </div>
          </div>

          <!-- Info -->
          <div class="product-info">
            <p class="brand">{{ product()!.brand }}</p>
            <h1 class="product-name">{{ product()!.name }}</h1>

            <div class="price-section">
              <span class="price">{{ formatPrice(product()!.price) }}</span>
              @if (product()!.originalPrice) {
                <span class="price-original">{{ formatPrice(product()!.originalPrice!) }}</span>
              }
            </div>

            <div class="rating">
              @for (star of stars(); track $index) {
                <mat-icon [class.filled]="star" class="star">star</mat-icon>
              }
              <span>{{ product()!.rating }} ({{ product()!.reviewCount }} reseñas)</span>
            </div>

            <mat-divider></mat-divider>

            <div class="selector-section">
              <p class="selector-label">Color: <strong>{{ selectedColor() }}</strong></p>
              <div class="options-row">
                @for (color of product()!.colors; track color) {
                  <button class="option-btn" [class.active]="selectedColor() === color"
                          (click)="selectedColor.set(color)">{{ color }}</button>
                }
              </div>
            </div>

            <div class="selector-section">
              <p class="selector-label">Talla: <strong>{{ selectedSize() }}</strong></p>
              <div class="options-row">
                @for (size of product()!.sizes; track size) {
                  <button class="option-btn size-btn" [class.active]="selectedSize() === size"
                          (click)="selectedSize.set(size)">{{ size }}</button>
                }
              </div>
            </div>

            <mat-divider></mat-divider>

            <div class="add-to-cart">
              <div class="quantity-selector">
                <button mat-icon-button (click)="changeQty(-1)"><mat-icon>remove</mat-icon></button>
                <span>{{ quantity() }}</span>
                <button mat-icon-button (click)="changeQty(1)"><mat-icon>add</mat-icon></button>
              </div>
              <button mat-raised-button class="add-btn" (click)="addToCart()">
                <mat-icon>shopping_bag</mat-icon>
                Agregar al Carrito
              </button>
              <button mat-icon-button class="wish-btn"><mat-icon>favorite_border</mat-icon></button>
            </div>

            <div class="product-description">
              <h3>Descripción</h3>
              <p>{{ product()!.description }}</p>
            </div>

            <div class="product-meta">
              <mat-icon>local_shipping</mat-icon> Envío gratis a partir de $200.000
              <br>
              <mat-icon>replay</mat-icon> Devoluciones gratis en 30 días
            </div>
          </div>
        </div>
      </div>
    } @else {
      <div class="loading">Cargando producto...</div>
    }
  `,
  styles: [`
    .product-detail { max-width: 1200px; margin: 0 auto; padding: 32px 60px; }
    .breadcrumb { color: #999; font-size: 0.85rem; margin-bottom: 32px; }
    .breadcrumb a { color: #555; text-decoration: none; }
    .breadcrumb a:hover { color: #c49a6c; }
    .product-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; }
    .main-image-wrapper { border-radius: 12px; overflow: hidden; }
    .main-image { width: 100%; aspect-ratio: 3/4; object-fit: cover; }
    .thumbnails { display: flex; gap: 12px; margin-top: 16px; }
    .thumbnail { width: 80px; height: 100px; object-fit: cover; border-radius: 8px; cursor: pointer; border: 2px solid transparent; transition: border-color 0.2s; }
    .thumbnail.active { border-color: #222; }
    .brand { color: #999; font-size: 0.8rem; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 8px; }
    .product-name { font-family: 'Playfair Display', serif; font-size: 2rem; color: #222; margin: 0 0 20px; }
    .price-section { display: flex; gap: 16px; align-items: center; margin-bottom: 16px; }
    .price { font-size: 1.6rem; font-weight: 700; color: #222; }
    .price-original { font-size: 1.1rem; color: #999; text-decoration: line-through; }
    .rating { display: flex; align-items: center; gap: 4px; margin-bottom: 24px; font-size: 0.85rem; color: #666; }
    .star { font-size: 18px; color: #ddd; }
    .star.filled { color: #f9a825; }
    .selector-section { margin: 20px 0; }
    .selector-label { margin: 0 0 10px; color: #555; font-size: 0.9rem; }
    .options-row { display: flex; gap: 8px; flex-wrap: wrap; }
    .option-btn {
      padding: 8px 16px; border: 1px solid #ddd; background: #fff;
      border-radius: 4px; cursor: pointer; font-size: 0.85rem; transition: all 0.2s;
    }
    .option-btn:hover, .option-btn.active { border-color: #222; background: #222; color: #fff; }
    .size-btn { min-width: 44px; text-align: center; }
    .add-to-cart { display: flex; gap: 12px; align-items: center; margin: 28px 0; }
    .quantity-selector { display: flex; align-items: center; gap: 8px; border: 1px solid #ddd; border-radius: 4px; padding: 4px 8px; }
    .add-btn { background: #222 !important; color: #fff !important; flex: 1; height: 48px !important; border-radius: 0 !important; }
    .wish-btn { border: 1px solid #ddd !important; }
    .product-description h3 { font-size: 1rem; font-weight: 600; margin: 0 0 8px; }
    .product-description p { color: #666; line-height: 1.7; }
    .product-meta { background: #faf8f5; padding: 16px; border-radius: 8px; margin-top: 24px; color: #555; font-size: 0.85rem; line-height: 2; display: flex; flex-direction: column; gap: 4px; }
    .product-meta mat-icon { font-size: 18px; vertical-align: middle; margin-right: 8px; color: #c49a6c; }
    .loading { text-align: center; padding: 80px; color: #999; }
    @media (max-width: 900px) {
      .product-detail { padding: 24px; }
      .product-layout { grid-template-columns: 1fr; gap: 32px; }
    }
  `]
})
export class ProductDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  private cartService = inject(CartService);
  private snackBar = inject(MatSnackBar);

  product = signal<Product | undefined>(undefined);
  selectedImage = signal('');
  selectedColor = signal('');
  selectedSize = signal('');
  quantity = signal(1);

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.productService.getProductById(id).subscribe(p => {
      if (p) {
        this.product.set(p);
        this.selectedImage.set(p.images[0]);
        this.selectedColor.set(p.colors[0]);
        this.selectedSize.set(p.sizes[0]);
      }
    });
  }

  formatPrice(price: number) { return this.productService.formatPrice(price); }

  stars() {
    return Array.from({ length: 5 }, (_, i) => i < Math.round(this.product()!.rating));
  }

  changeQty(delta: number) {
    this.quantity.update(q => Math.max(1, q + delta));
  }

  addToCart() {
    const p = this.product();
    if (!p) return;
    this.cartService.addToCart(p, this.selectedSize(), this.selectedColor(), this.quantity());
    this.snackBar.open('Producto agregado al carrito', 'Ver carrito', { duration: 3000 });
  }
}
