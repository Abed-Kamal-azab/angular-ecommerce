import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AllProductsComponent } from './component/all-products/all-products.component';
import { ProductsDetailsComponent } from './component/products-details/products-details.component';
import { SharedModule } from '../shared/shared.module';
import { ProductComponent } from './component/product/product.component';
import { RouterLink } from '@angular/router';

@NgModule({
  declarations: [
    AllProductsComponent,
    ProductsDetailsComponent,
    ProductComponent,
  ],
  imports: [CommonModule, SharedModule, RouterLink],
  exports: [AllProductsComponent, ProductsDetailsComponent, ProductComponent],
})
export class ProductsModule {}
