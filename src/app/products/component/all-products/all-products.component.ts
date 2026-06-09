import { Component, inject, OnInit } from '@angular/core';
import { ProductsService } from '../../services/products.service';
import { cartProduct, Product } from '../../models/product.model';

@Component({
  selector: 'app-all-products',
  standalone: false,
  templateUrl: './all-products.component.html',
  styleUrl: './all-products.component.scss',
})
export class AllProductsComponent implements OnInit {
  productService = inject(ProductsService);

  products: Product[] = [];
  categories: string[] = [];
  isLoading: boolean = false;
  cartProducts: any[] = [];

  ngOnInit(): void {
    this.getProducts();
    this.getCategories();
  }

  getProducts() {
    this.isLoading = true;
    this.productService
      .getAllProducts()
      .pipe()
      .subscribe({
        next: (res: any) => {
          console.log(res);
          this.products = res;
        },
        error: (error) => {
          console.log(error.message);
          alert(error.message);
        },
        complete: () => (this.isLoading = false),
      });
  }

  getCategories() {
    this.isLoading = true;

    this.productService.getAllCategories().subscribe({
      next: (res: any) => {
        // console.log(res);
        this.categories = res;
      },
      error: (error) => {
        console.log(error.message);
        alert(error.message);
      },
      complete: () => (this.isLoading = false),
    });
  }
  filterCategory(event: any) {
    let value = event.target.value;
    console.log(value);
    if (value === 'All') {
      this.getProducts();
    } else {
      this.getProductsCategories(value);
    }
  }

  getProductsCategories(keyword: string) {
    this.isLoading = true;
    this.productService.getProductsByCategories(keyword).subscribe({
      next: (res: any) => {
        console.log(res);
        this.products = res;
      },
      error: (err) => console.log(err),
      complete: () => (this.isLoading = false),
    });
  }
  addToCart(event: any) {
    if ('cart' in localStorage) {
      this.cartProducts = JSON.parse(localStorage.getItem('cart')!);

      let exist = this.cartProducts.find((p) => p.item.id === event.item.id);
      if (exist) {
        alert('Product is already in your Cart!');
      } else {
        this.cartProducts.push(event);
        localStorage.setItem('cart', JSON.stringify(this.cartProducts));
      }
    } else {
      this.cartProducts.push(event);
      localStorage.setItem('cart', JSON.stringify(this.cartProducts));
    }
  }
}
