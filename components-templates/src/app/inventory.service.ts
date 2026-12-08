import { Injectable, signal } from '@angular/core';
import allProducts from './products.json';

@Injectable({
  providedIn: 'root',
})
export class InventoryService {
  private inventoryFromProducts = allProducts.reduce((acc, product) => {
    acc[product.id] = 5;
    return acc;
  }, {} as Record<number, number>)
  private allInventory = signal<Record<number, number>>(this.inventoryFromProducts);

  constructor() {}

  get(productId: number) {
    return this.allInventory()[productId] || 0;
  }

  decrement(productId: number) {
    this.allInventory.update((inventory) => {
      return { ...inventory, [productId]: (inventory[productId] || 0) - 1 };
    });
  }

  increment(productId: number) {
    this.allInventory.update((inventory) => { 
      return { ...inventory, [productId]: (inventory[productId] || 0) + 1 };
    });
  }
}
