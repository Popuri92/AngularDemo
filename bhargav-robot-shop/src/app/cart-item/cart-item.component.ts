import { Component,signal,input } from '@angular/core';
import { IProduct } from '../product-details/product.model';
import { CurrencyPipe, NgClass } from '@angular/common';

@Component({
  selector: 'bot-cart-item',
  imports: [CurrencyPipe, NgClass],
  templateUrl: './cart-item.component.html',
  styleUrl: './cart-item.component.css',
})
export class CartItemComponent {
  product = input.required<IProduct>();

  
  getImageUrl(product:IProduct)
  {
    return '/images/robot-parts/' + product.imageName;
  }
  removeFromCart()
  {
   
  }
  getPriceClasses()
  {
    return {strikethrough:this.product().discount>0};
  }
}
