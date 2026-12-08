import { Component } from '@angular/core';
import { ProductDetailsComponent } from "../product-details/product-details.component";
import { IProduct } from '../product.model';
import allProducts from '../products.json';
import { FilterByCategoryTypePipe } from '../filter-by-category-type-pipe';
import { CartService } from '../cart.service';

@Component({
  selector: 'bot-catalog',
  imports: [ProductDetailsComponent,FilterByCategoryTypePipe],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.css'
})
export class CatalogComponent {
  
  constructor(private cartService: CartService) { }

  products: IProduct[] = allProducts;

  categoryFilter: string | null = null;

   addToCart(product: IProduct) {
    this.cartService.addToCart(product);
  }

  addProduct()
  {
    this.products= [...this.products,{
      "id": 6,
      "name": "New Product",
      "category": "new",
      "imageName": "arm-propeller.png",
      "price": 100,
      "discount": 0,
      "description": "This is a new product."
    }];
  }
}
