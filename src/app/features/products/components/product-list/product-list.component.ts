import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { ProductService, ProductFilters, ProductPage } from '../../services/product.service';
import { Product } from '../../models/product';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, TranslateModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss'
})
export class ProductListComponent implements OnInit {
  private productService = inject(ProductService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  products: Product[] = [];
  total = 0;
  page = 1;
  pageSize = 6;
  totalPages = 1;

  filters: ProductFilters = {};

  brands: string[] = [];
  suppliers: string[] = [];
  categories: string[] = [];

  ngOnInit(): void {
    this.productService.getProducts().subscribe(all => {
      this.brands = [...new Set(all.map(p => p.brand))].sort();
      this.suppliers = [...new Set(all.map(p => p.supplier))].sort();
      this.categories = [...new Set(all.map(p => p.category))].sort();
    });

    this.route.queryParams.subscribe(params => {
      this.filters = {
        search: params['search'] || '',
        brand: params['brand'] || '',
        supplier: params['supplier'] || '',
        category: params['category'] || '',
        inStockOnly: params['inStockOnly'] === 'true',
        minPrice: params['minPrice'] ? +params['minPrice'] : undefined,
        maxPrice: params['maxPrice'] ? +params['maxPrice'] : undefined,
        sort: params['sort'] || '',
        page: params['page'] ? +params['page'] : 1,
        pageSize: this.pageSize
      };
      this.loadProducts();
    });
  }

  loadProducts(): void {
    this.productService.getProductsPaged(this.filters).subscribe(res => {
      this.products = res.items;
      this.total = res.total;
      this.page = res.page;
      this.totalPages = res.totalPages;
    });
  }

  applyFilters(): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        search: this.filters.search || null,
        brand: this.filters.brand || null,
        supplier: this.filters.supplier || null,
        category: this.filters.category || null,
        inStockOnly: this.filters.inStockOnly ? 'true' : null,
        minPrice: this.filters.minPrice ?? null,
        maxPrice: this.filters.maxPrice ?? null,
        sort: this.filters.sort || null,
        page: 1
      },
      queryParamsHandling: 'merge'
    });
  }

  resetFilters(): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {}
    });
  }

  goToPage(p: number): void {
    if (p < 1 || p > this.totalPages) return;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page: p },
      queryParamsHandling: 'merge'
    });
  }

  trackById(_: number, item: Product): number {
    return item.id;
  }
}