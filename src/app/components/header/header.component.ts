import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, MatToolbarModule, MatButtonModule, MatIconModule, MatBadgeModule],
  template: `
    <mat-toolbar class="header-toolbar">
      <div class="header-left">
        <a routerLink="/" class="brand-logo">StyleHub</a>
      </div>
      <nav class="header-nav">
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}" mat-button>Inicio</a>
        <a routerLink="/catalog" routerLinkActive="active" mat-button>Catálogo</a>
        <a routerLink="/catalog" [queryParams]="{category:'women'}" mat-button>Mujer</a>
        <a routerLink="/catalog" [queryParams]="{category:'men'}" mat-button>Hombre</a>
        <a routerLink="/catalog" [queryParams]="{category:'accessories'}" mat-button>Accesorios</a>
      </nav>
      <div class="header-actions">
        <button mat-icon-button aria-label="Buscar">
          <mat-icon>search</mat-icon>
        </button>
        <button mat-icon-button aria-label="Favoritos">
          <mat-icon>favorite_border</mat-icon>
        </button>
        <a routerLink="/cart" mat-icon-button aria-label="Carrito">
          <mat-icon [matBadge]="cartCount() || null" matBadgeColor="warn">shopping_bag</mat-icon>
        </a>
      </div>
    </mat-toolbar>
  `,
  styles: [`
    .header-toolbar {
      background: #fff;
      color: #222;
      border-bottom: 1px solid #eee;
      padding: 0 24px;
      display: flex;
      justify-content: space-between;
      position: sticky;
      top: 0;
      z-index: 100;
    }
    .brand-logo {
      font-family: 'Playfair Display', serif;
      font-size: 1.6rem;
      font-weight: 700;
      color: #222;
      text-decoration: none;
      letter-spacing: 2px;
    }
    .header-nav a {
      color: #555;
      font-weight: 500;
      letter-spacing: 0.5px;
      font-size: 0.85rem;
    }
    .header-nav a.active {
      color: #c49a6c;
    }
    .header-actions {
      display: flex;
      gap: 4px;
    }
    @media (max-width: 768px) {
      .header-nav { display: none; }
    }
  `]
})
export class HeaderComponent {
  private cartService = inject(CartService);
  cartCount = this.cartService.cartCount;
}
