import { Routes } from '@angular/router';
import { ProductSelectionComponent } from './products/product-selection/product-selection.component';

export const routes: Routes = [
    {path:'',redirectTo:'/products',pathMatch:'full'},
    {path:'products', component:ProductSelectionComponent}
];
