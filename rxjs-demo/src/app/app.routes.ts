import { Routes } from '@angular/router';
import { ProductSelection } from './products/product-selection/product-selection';

export const routes: Routes = [
    {path:'',redirectTo:'/products',pathMatch:'full'},
    {path:'products', component:ProductSelection}
];
