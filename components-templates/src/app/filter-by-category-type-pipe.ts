import { Pipe, PipeTransform } from '@angular/core';
import { IProduct } from './product.model';

@Pipe({
  name: 'filterByCategoryType',
  //pure: false, // avoid for performance issues, but will update the view when the input changes
})
export class FilterByCategoryTypePipe implements PipeTransform {
  transform(products: IProduct[], categoryFilter: string | null): IProduct[] {
    if (!categoryFilter) {
      return products;
    }
    return products.filter(product => product.category === categoryFilter);
  }
}
