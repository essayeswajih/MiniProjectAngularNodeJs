import { Injectable } from '@angular/core';
import axios from 'axios';
import { Product } from '../pages/home/home';

@Injectable({
  providedIn: 'root',
})
export class Api {

  private API_URL = "http://localhost:3000/products";

  constructor() {}

  async getProducts(): Promise<Product[]> {
    try {
      const response = await axios.get<Product[]>(this.API_URL);
      return response.data;
    } catch (err) {
      console.error('Axios error:', err);
      return [];
    }
  }
}
