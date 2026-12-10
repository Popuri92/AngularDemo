import { Routes } from '@angular/router';
import { ProductSelection } from './products/product-selection/product-selection';
import { ReviewSearch } from './reviews/review-search/review-search';

export const routes: Routes = [
    {path:'',redirectTo:'/products',pathMatch:'full'},
    {path:'products', component:ProductSelection},
    {path:'reviews', component:ReviewSearch},
];
