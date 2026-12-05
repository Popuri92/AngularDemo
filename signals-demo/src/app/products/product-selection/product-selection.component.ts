import { Component, computed, effect, inject, linkedSignal, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product } from '../product';
import { CurrencyPipe } from '@angular/common';
import { ProductService } from '../product.service';
import { ReviewListComponent } from '../../reviews/review-list/review-list.component';

@Component({
  selector: 'app-product-selection',
  imports: [FormsModule,CurrencyPipe,ReviewListComponent],
  templateUrl: './product-selection.component.html',
  styleUrl: './product-selection.component.css',
})
export class ProductSelectionComponent {

  pageTitle = 'Product Selection';
  private productService = inject(ProductService);

  selectedProduct = this.productService.selectedProduct;

  quantity = linkedSignal({
    source: this.selectedProduct,
    computation: p => 1
  });

  products = this.productService.produtsResource.value;
  isLoading = this.productService.produtsResource.isLoading;
  error = this.productService.produtsResource.error;
  errroMessage = computed(() =>this.error()? this.error()?.message: "");
  

  total = computed(() =>(this.selectedProduct()?.price ?? 0) * this.quantity() );
  color = computed(()=>this.total()>200?'green':'blue');


  onIncrease()
  {
    //this.quantity.set(5);
    this.quantity.update(q => q+1);
  }
   onDecrease()
  {
    //this.quantity.set(5);
    this.quantity.update(q => q <= 0 ? 0: q-1);
  }

  qtyEffect = effect(() => console.log('quantity', this.quantity()));

}
