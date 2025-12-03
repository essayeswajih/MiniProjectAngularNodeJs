import { Component, OnInit, ChangeDetectorRef  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { Api } from '../../api/api';

export interface Product { id: number; name: string; price: number; img: string; }

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule
  ],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class Home implements OnInit {

  products: Product[] = [];
  loading = false;

  constructor(private router: Router, private api: Api,private cd: ChangeDetectorRef) {}

  async ngOnInit() {
    this.loading = true;
    this.products = await this.api.getProducts();
    this.cd.detectChanges();
    this.loading = false;
  }

  addToCart(product: Product) {
    alert(`${product.name} added to cart!`);
  }

  navigateToShop() {
    this.router.navigate(['/shop']);
  }
}
