import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../../services/products.service';

@Component({
  selector: 'app-products-details',
  standalone: false,
  templateUrl: './products-details.component.html',
  styleUrl: './products-details.component.scss',
})
export class ProductsDetailsComponent implements OnInit {
  isLoading: boolean = false;
  id: any;
  data: any = {};
  activatedRoute = inject(ActivatedRoute);
  productsService = inject(ProductsService);

  constructor() {
    this.id = this.activatedRoute.snapshot.paramMap.get('id');
    console.log(this.id);
  }
  ngOnInit(): void {
    this.getProduct();
  }
  getProduct() {
    this.isLoading = true;
    this.productsService.getProductById(this.id).subscribe({
      next: (res) => {
        console.log(res);
        this.data = res;
        this.isLoading = false;
      },
      error: (error) => {
        alert(error);
        this.isLoading = false;
      },
    });
  }
}
