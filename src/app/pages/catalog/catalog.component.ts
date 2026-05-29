import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NgFor } from '@angular/common';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatChipsModule } from '@angular/material/chips';
import { FormsModule } from '@angular/forms';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { ProductService } from '../../services/product.service';
import { Product, Category } from '../../models/product.model';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [RouterLink, NgFor, MatButtonToggleModule, MatSelectModule, MatFormFieldModule, MatChipsModule, FormsModule, ProductCardComponent],
  template: `
    <div class="catalog-container">
      <div class="catalog-header">
        <h1>Catálogo</h1>
        <p>{{ filteredProducts().length }} productos</p>
      </div>

      <div class="catalog-filters">
        <div class="filter-categories">
          <button
            *ngFor="let cat of categories"
            [class.active]="selectedCategory() === cat.value"
            (click)="selectCategory(cat.value)"
            class="filter-btn">
            {{ cat.label }}
          </button>
        </div>
        <mat-form-field appearance="outline" class="sort-field">
          <mat-label>Ordenar por</mat-label>
          <mat-select [(ngModel)]="sortBy" (ngModelChange)="applySort()">
            <mat-option value="default">Relevancia</mat-option>
            <mat-option value="price-asc">Precio: Menor a Mayor</mat-option>
            <mat-option value="price-desc">Precio: Mayor a Menor</mat-option>
            <mat-option value="rating">Mejor Valorados</mat-option>
          </mat-select>
        </mat-form-field>
      </div>

      <div class="products-grid">
        @for (product of filteredProducts(); track product.id) {
          <app-product-card [product]="product"></app-product-card>
        }
      </div>
    </div>
  `,
  styles: [`
    .catalog-container { max-width: 1200px; margin: 0 auto; padding: 40px 60px; }
    .catalog-header { margin-bottom: 32px; }
    .catalog-header h1 { font-family: 'Playfair Display', serif; font-size: 2.2rem; color: #222; margin: 0 0 4px; }
    .catalog-header p { color: #999; margin: 0; }
    .catalog-filters { display: flex; align-items: center; justify-content: space-between; margin-bottom: 32px; flex-wrap: wrap; gap: 16px; }
    .filter-categories { display: flex; gap: 8px; flex-wrap: wrap; }
    .filter-btn {
      padding: 8px 20px;
      border: 1px solid #ddd;
      background: #fff;
      border-radius: 24px;
      cursor: pointer;
      font-size: 0.85rem;
      transition: all 0.2s;
      color: #555;
    }
    .filter-btn:hover, .filter-btn.active { background: #222; color: #fff; border-color: #222; }
    .sort-field { width: 200px; }
    .products-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
    @media (max-width: 900px) {
      .catalog-container { padding: 24px; }
      .products-grid { grid-template-columns: repeat(2, 1fr); }
    }
  `]
})
export class CatalogComponent implements OnInit {
  private productService = inject(ProductService);
  private route = inject(ActivatedRoute);

  categories = [
    { label: 'Todo', value: 'all' as Category },
    { label: 'Mujer', value: 'women' as Category },
    { label: 'Hombre', value: 'men' as Category },
    { label: 'Accesorios', value: 'accessories' as Category },
    { label: 'Zapatos', value: 'shoes' as Category }
  ];

  selectedCategory = signal<Category>('all');
  allProducts = signal<Product[]>([]);
  filteredProducts = signal<Product[]>([]);
  sortBy = 'default';

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const cat = (params['category'] as Category) || 'all';
      this.selectedCategory.set(cat);
      this.loadProducts(cat);
    });
  }

  selectCategory(cat: Category) {
    this.selectedCategory.set(cat);
    this.loadProducts(cat);
  }

  loadProducts(cat: Category) {
    this.productService.getProducts(cat).subscribe(products => {
      this.allProducts.set(products);
      this.applySort();
    });
  }

  applySort() {
    let sorted = [...this.allProducts()];
    if (this.sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (this.sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (this.sortBy === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    this.filteredProducts.set(sorted);
  }
}
