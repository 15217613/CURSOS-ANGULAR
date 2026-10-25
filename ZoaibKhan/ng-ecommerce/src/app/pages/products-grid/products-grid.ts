import { Component, computed, input, signal } from '@angular/core';
import { Product } from '../../models/product';
import { ProductCard } from '../../components/product-card/product-card';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { RouterLink } from '@angular/router';
import { TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-products-grid',
  imports: [ProductCard, MatSidenavModule, MatListModule, TitleCasePipe, RouterLink],
  template: ` 
  <mat-sidenav-container>
    <mat-sidenav mode="side" opened="true">
      <div class="p-6">
        <h2 class="text-lg text-gray-900">Categories</h2>
        <mat-nav-list>
          @for (cat of categories(); track cat) {
            <mat-list-item [activated]="cat === category()" class="my-2" [routerLink]="['/products', cat]">
              <span matListItemTitle class="font-medium" [class]="cat === category() ? '!text-white' : null">{{ cat | titlecase }}</span>
            </mat-list-item>
          }
        </mat-nav-list>
      </div>
    </mat-sidenav>
    <mat-sidenav-content class="bg-gray-100 p-6 h-full">
      <h1 class="text-2xl font-bold text-gray-900 mb-1"> {{ category() | titlecase }}</h1>
      <p class="text-base text-gray-600 mb-6">{{ filteredProducts().length }} products found</p>
      <div class="responsive-grid">
        @for (product of filteredProducts(); track product.id) {
          <app-product-card [product]="product" />
        }
      </div>
    </mat-sidenav-content>
  </mat-sidenav-container>
  `,
  styles: ``,
})
export default class ProductsGrid {
  category = input<string>('all');

  products = signal<Product[]>([
    {
      id: '1',
      name: 'Wireless Headphones',
      description: 'Sony WH-1000XM4 Wireless Noise Cancelling Headphones',
      price: 10,
      imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      rating: 4,
      reviewCount: 10,
      inStock: true,
      category: 'electronics',
    },
    {
      id: '2',
      name: 'Coat for winter',
      description: 'A warm and stylish coat for winter',
      price: 20,
      imageUrl: 'https://plus.unsplash.com/premium_photo-1675186049366-64a655f8f537?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      rating: 5,
      reviewCount: 20,
      inStock: false,
      category: 'clothing',
    },
    {
      id: '3',
      name: 'Professional Camera',
      description: 'Canon EOS R6 Mirrorless Digital Camera Body',
      price: 30,
      imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2FtZXJhfGVufDB8fDB8fHww',
      rating: 3,
      reviewCount: 30,
      inStock: true,
      category: 'electronics',
    },
    {
      id: '4',
      name: 'Smart 4K TV',
      description: 'Samsung 55-inch Class QLED 4K Smart TV',
      price: 30,
      imageUrl: 'https://images.unsplash.com/photo-1646861039459-fd9e3aabf3fb?q=80&w=1452&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      rating: 3,
      reviewCount: 30,
      inStock: true,
      category: 'electronics',
    },
    {
      id: '5',
      name: 'Jacket for winter',
      description: 'A warm and stylish jacket for winter',
      price: 30,
      imageUrl: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=872&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      rating: 3,
      reviewCount: 30,
      inStock: true,
      category: 'clothing',
    },
    {
      id: '6',
      name: 'Blouse for summer',
      description: 'A light and stylish blouse for summer',
      price: 30,
      imageUrl: 'https://images.unsplash.com/photo-1564584217132-2271feaeb3c5?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      rating: 3,
      reviewCount: 30,
      inStock: true,
      category: 'clothing',
    },
  ]);

  filteredProducts = computed(() => {
    if (this.category() === 'all') return this.products();

    return this.products().filter((p: Product) => p.category === this.category().toLowerCase())
  });

  categories = signal<string[]>(['all', 'electronics', 'clothing']);
}
