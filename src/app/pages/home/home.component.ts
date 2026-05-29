import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, MatButtonModule, MatIconModule, ProductCardComponent],
  template: `
    <!-- Hero Banner -->
    <section class="hero">
      <div class="hero-content">
        <p class="hero-subtitle">Nueva Colección 2024</p>
        <h1 class="hero-title">Moda que<br><em>te define</em></h1>
        <p class="hero-desc">Descubre piezas únicas diseñadas para cada momento de tu vida.</p>
        <div class="hero-actions">
          <a routerLink="/catalog" mat-raised-button class="btn-primary">Explorar Colección</a>
          <a routerLink="/catalog" [queryParams]="{category:'women'}" mat-stroked-button class="btn-secondary">Ver Mujer</a>
        </div>
      </div>
      <div class="hero-image">
        <img src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=700" alt="Fashion Hero">
      </div>
    </section>

    <!-- Categories -->
    <section class="categories">
      <div class="section-header">
        <h2>Categorías</h2>
      </div>
      <div class="categories-grid">
        <a routerLink="/catalog" [queryParams]="{category:'women'}" class="category-card">
          <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=300" alt="Mujer">
          <span>Mujer</span>
        </a>
        <a routerLink="/catalog" [queryParams]="{category:'men'}" class="category-card">
          <img src="https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=300" alt="Hombre">
          <span>Hombre</span>
        </a>
        <a routerLink="/catalog" [queryParams]="{category:'accessories'}" class="category-card">
          <img src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=300" alt="Accesorios">
          <span>Accesorios</span>
        </a>
        <a routerLink="/catalog" [queryParams]="{category:'shoes'}" class="category-card">
          <img src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=300" alt="Zapatos">
          <span>Zapatos</span>
        </a>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="featured-products">
      <div class="section-header">
        <h2>Destacados</h2>
        <a routerLink="/catalog" mat-button class="see-all">Ver todo <mat-icon>arrow_forward</mat-icon></a>
      </div>
      <div class="products-grid">
        @for (product of featuredProducts(); track product.id) {
          <app-product-card [product]="product"></app-product-card>
        }
      </div>
    </section>

    <!-- Promo Banner -->
    <section class="promo-banner">
      <div class="promo-content">
        <h2>Envío gratis en compras mayores a $200.000</h2>
        <p>Válido para toda Colombia • Entrega en 3-5 días hábiles</p>
        <a routerLink="/catalog" mat-raised-button class="btn-primary-light">Comprar Ahora</a>
      </div>
    </section>
  `,
  styles: [`
    /* Hero */
    .hero {
      display: grid;
      grid-template-columns: 1fr 1fr;
      min-height: 520px;
      overflow: hidden;
    }
    .hero-content {
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding: 60px 60px 60px 80px;
      background: #faf8f5;
    }
    .hero-subtitle { color: #c49a6c; font-size: 0.85rem; letter-spacing: 3px; text-transform: uppercase; margin: 0 0 16px; }
    .hero-title { font-family: 'Playfair Display', serif; font-size: 3.5rem; line-height: 1.1; color: #222; margin: 0 0 20px; }
    .hero-title em { font-style: italic; color: #c49a6c; }
    .hero-desc { color: #666; font-size: 1rem; line-height: 1.7; margin: 0 0 32px; max-width: 380px; }
    .hero-actions { display: flex; gap: 16px; flex-wrap: wrap; }
    .btn-primary { background: #222 !important; color: #fff !important; border-radius: 0 !important; padding: 0 32px !important; height: 48px !important; }
    .btn-secondary { color: #222 !important; border-color: #222 !important; border-radius: 0 !important; height: 48px !important; padding: 0 32px !important; }
    .hero-image { overflow: hidden; }
    .hero-image img { width: 100%; height: 100%; object-fit: cover; }

    /* Categories */
    .categories { padding: 60px 60px; max-width: 1200px; margin: 0 auto; }
    .section-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 32px; }
    .section-header h2 { font-family: 'Playfair Display', serif; font-size: 2rem; color: #222; margin: 0; }
    .categories-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
    .category-card {
      position: relative;
      border-radius: 12px;
      overflow: hidden;
      text-decoration: none;
      display: block;
      padding-top: 130%;
    }
    .category-card img { position: absolute; top:0;left:0;width:100%;height:100%;object-fit:cover;transition:transform 0.4s; }
    .category-card:hover img { transform: scale(1.05); }
    .category-card span {
      position: absolute;
      bottom: 0; left: 0; right: 0;
      padding: 40px 20px 20px;
      background: linear-gradient(transparent, rgba(0,0,0,0.6));
      color: #fff;
      font-weight: 600;
      font-size: 1.1rem;
      letter-spacing: 1px;
    }

    /* Featured */
    .featured-products { padding: 60px; max-width: 1200px; margin: 0 auto; }
    .products-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
    .see-all { color: #c49a6c !important; display: flex; align-items: center; }

    /* Promo */
    .promo-banner {
      background: #222;
      padding: 80px;
      text-align: center;
      margin-top: 40px;
    }
    .promo-content h2 { font-family: 'Playfair Display', serif; color: #fff; font-size: 2rem; margin: 0 0 12px; }
    .promo-content p { color: #aaa; margin: 0 0 32px; }
    .btn-primary-light { background: #c49a6c !important; color: #fff !important; border-radius: 0 !important; padding: 0 40px !important; height: 48px !important; }

    @media (max-width: 900px) {
      .hero { grid-template-columns: 1fr; }
      .hero-image { display: none; }
      .hero-content { padding: 60px 24px; }
      .categories-grid { grid-template-columns: repeat(2, 1fr); }
      .products-grid { grid-template-columns: repeat(2, 1fr); }
      .featured-products, .categories { padding: 40px 24px; }
    }
  `]
})
export class HomeComponent implements OnInit {
  private productService = inject(ProductService);
  featuredProducts = signal<Product[]>([]);

  ngOnInit() {
    this.productService.getFeaturedProducts().subscribe(p => this.featuredProducts.set(p));
  }
}
