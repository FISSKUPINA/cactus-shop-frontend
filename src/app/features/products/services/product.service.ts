import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Product } from '../models/product';

export interface ProductFilters {
  search?: string;
  brand?: string;
  supplier?: string;
  category?: string;
  inStockOnly?: boolean;
  minPrice?: number;
  maxPrice?: number;
  sort?: 'name-asc' | 'name-desc' | 'price-asc' | 'price-desc' | '';
  page?: number;
  pageSize?: number;
}

export interface ProductPage {
  items: Product[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly mockProducts: Product[] = [
    {
      id: 1,
      name: 'Echinocactus grusonii',
      price: 24.9,
      stock: 12,
      category: 'Krogličasti kaktusi',
      brand: 'CactusCo',
      supplier: 'Zeleni dom',
      shortDescription: 'Zlati krogličasti kaktus, odporen in enostaven za nego.',
      longDescription: 'Echinocactus grusonii, znan tudi kot zlati sod, je okrogel kaktus z izrazitimi zlatimi trni. Primeren je za začetnike, saj potrebuje malo vode in veliko sonca. Odličen za okensko polico ali teraso.',
      warranty: '24 mesecev',
      officialUrl: 'https://en.wikipedia.org/wiki/Kroenleinia_grusonii',
      imageUrl: 'assets/cactus-hero.jpg'
    },
    {
      id: 2,
      name: 'Opuntia ficus-indica',
      price: 19.9,
      stock: 8,
      category: 'Opuncije',
      brand: 'DesertGreen',
      supplier: 'Kaktus center',
      shortDescription: 'Opuncija z užitnimi plodovi, primerna za sončne balkone.',
      longDescription: 'Opuntia ficus-indica je vrsta kaktusa, ki zraste v grm in ob ugodnih pogojih obrodi užitne plodove. Potrebuje veliko sonca in dobro odcedna tla.',
      warranty: '12 mesecev',
      officialUrl: 'https://en.wikipedia.org/wiki/Opuntia_ficus-indica',
      imageUrl: 'assets/cactus-hero.jpg'
    },
    {
      id: 3,
      name: 'Mammillaria elongata',
      price: 14.5,
      stock: 20,
      category: 'Majhni kaktusi',
      brand: 'CactusCo',
      supplier: 'Zeleni dom',
      shortDescription: 'Majhen stebričast kaktus, idealen za začetnike.',
      longDescription: 'Mammillaria elongata tvori skupine stebričkov z rumenkastimi trni. Zelo enostaven za nego, primeren za manjše prostore in pisarne.',
      warranty: '12 mesecev',
      officialUrl: 'https://en.wikipedia.org/wiki/Mammillaria_elongata',
      imageUrl: 'assets/cactus-hero.jpg'
    },
    {
      id: 4,
      name: 'Cereus repandus',
      price: 34.9,
      stock: 5,
      category: 'Stebričasti kaktusi',
      brand: 'DesertGreen',
      supplier: 'Kaktus center',
      shortDescription: 'Visok stebričast kaktus, primeren za večje prostore.',
      longDescription: 'Cereus repandus lahko zraste več metrov visoko. Potrebuje veliko svetlobe in prostor. Primeren za ljubitelje večjih rastlin.',
      warranty: '24 mesecev',
      officialUrl: 'https://en.wikipedia.org/wiki/Cereus_repandus',
      imageUrl: 'assets/cactus-hero.jpg'
    },
    {
      id: 5,
      name: 'Astrophytum asterias',
      price: 29.9,
      stock: 0,
      category: 'Krogličasti kaktusi',
      brand: 'CactusCo',
      supplier: 'Zeleni dom',
      shortDescription: 'Zvezdasti kaktus brez trnov, zelo dekorativen.',
      longDescription: 'Astrophytum asterias je majhen kaktus z značilno zvezdasto obliko in brez trnov. Primeren za izkušene gojitelje, saj je občutljiv na prekomerno zalivanje.',
      warranty: '12 mesecev',
      officialUrl: 'https://en.wikipedia.org/wiki/Astrophytum_asterias',
      imageUrl: 'assets/cactus-hero.jpg'
    },
    {
      id: 6,
      name: 'Ferocactus wislizeni',
      price: 27.5,
      stock: 3,
      category: 'Sodasti kaktusi',
      brand: 'DesertGreen',
      supplier: 'Kaktus center',
      shortDescription: 'Sodast kaktus z močnimi trni, zelo odporen.',
      longDescription: 'Ferocactus wislizeni je sodast kaktus, ki prenese sušo in visoke temperature. Primeren za zunanje sončne površine.',
      warranty: '24 mesecev',
      officialUrl: 'https://en.wikipedia.org/wiki/Ferocactus_wislizeni',
      imageUrl: 'assets/cactus-hero.jpg'
    }
  ];

  getProducts(): Observable<Product[]> {
    return of(this.mockProducts);
  }

  getProductById(id: number): Observable<Product | undefined> {
    return of(this.mockProducts.find(p => p.id === id));
  }

  getProductsPaged(filters: ProductFilters = {}): Observable<ProductPage> {
    let result = [...this.mockProducts];

    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q)
      );
    }

    if (filters.brand) {
      result = result.filter(p => p.brand === filters.brand);
    }

    if (filters.supplier) {
      result = result.filter(p => p.supplier === filters.supplier);
    }

    if (filters.category) {
      result = result.filter(p => p.category === filters.category);
    }

    if (filters.inStockOnly) {
      result = result.filter(p => p.stock > 0);
    }

    if (filters.minPrice != null) {
      result = result.filter(p => p.price >= filters.minPrice!);
    }

    if (filters.maxPrice != null) {
      result = result.filter(p => p.price <= filters.maxPrice!);
    }

    switch (filters.sort) {
      case 'name-asc':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        result.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      default:
        break;
    }

    const page = filters.page ?? 1;
    const pageSize = filters.pageSize ?? 4;
    const total = result.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const start = (page - 1) * pageSize;
    const items = result.slice(start, start + pageSize);

    return of({ items, total, page, pageSize, totalPages });
  }
}