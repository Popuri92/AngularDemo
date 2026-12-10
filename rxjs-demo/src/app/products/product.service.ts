import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Product } from './product';
import { rxResource } from '@angular/core/rxjs-interop';
import { map } from 'rxjs/internal/operators/map';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private productsUrl = 'api/products';
  private http = inject(HttpClient);
  // Signals to support the template
  selectedProduct = signal<Product | undefined>(undefined);

  // Retrieve data into a signal 
  
  //productsResource = httpResource<Product[]>(() => this.productsUrl, { defaultValue: [] });

  productsResource = rxResource({
    stream: () => this.http.get<Product[]>(this.productsUrl).pipe(
      map(items => items.sort((a, b) => a.productName.localeCompare(b.productName)))
    ),
    defaultValue: []
  });
}
