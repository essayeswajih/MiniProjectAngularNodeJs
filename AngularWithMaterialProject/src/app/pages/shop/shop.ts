import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatGridListModule } from '@angular/material/grid-list';
import { Api } from '../../api/api';
import { Product } from '../home/home';


@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatGridListModule
  ],
  templateUrl: './shop.html',
  styleUrls: ['./shop.scss']
})
export class Shop implements OnInit {
  loading: Boolean = false;
  products: Product[] = [];
  constructor(private api: Api,private cd: ChangeDetectorRef) {}
  async ngOnInit() {
    this.loading = true;
    this.products = await this.api.getProducts();
    this.cd.detectChanges();
    this.loading = false;
  }


  addToCart(product: Product) {
    console.log(`Added ${product.name} to cart!`);
    alert(`${product.name} added to cart!`);
  }

}
[
    { id: 1, name: 'Hydrating Face Cream', price: 25, image: '/assets/products/cream1.jpg', rating: 5 },
    { id: 2, name: 'Vitamin C Serum', price: 35, image: '/assets/products/serum1.jpg', rating: 4 },
    { id: 3, name: 'Gentle Cleanser', price: 20, image: '/assets/products/cleanser1.jpg', rating: 4 },
    { id: 4, name: 'Sunscreen SPF50', price: 30, image: '/assets/products/sunscreen1.jpg', rating: 5 },
    { id: 5, name: 'Night Repair Oil', price: 40, image: '/assets/products/oil1.jpg', rating: 5 },
    { id: 6, name: 'Exfoliating Scrub', price: 22, image: '/assets/products/scrub1.jpg', rating: 3 },
  ];