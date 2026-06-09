import { Component, inject, OnInit } from '@angular/core';
import { CartsService } from '../../services/carts.service';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss',
})
export class CartComponent implements OnInit {
  cartProducts: any[] = [];
  cartsService = inject(CartsService);
  total: any = 0;
  success: boolean = false;
  ngOnInit(): void {
    this.getCartProducts();
  }
  getCartProducts() {
    if ('cart' in localStorage) {
      this.cartProducts = JSON.parse(localStorage.getItem('cart')!);
    }
    this.getCartTotal();
    // console.log(this.cartProducts);
  }
  minusAmount(index: number) {
    this.cartProducts[index].quantity--;
    localStorage.setItem('cart', JSON.stringify(this.cartProducts));
    this.getCartTotal();
  }
  addAmount(index: number) {
    this.cartProducts[index].quantity++;
    localStorage.setItem('cart', JSON.stringify(this.cartProducts));
    this.getCartTotal();
    console.log(this.cartProducts);
  }
  changeDetect() {
    localStorage.setItem('cart', JSON.stringify(this.cartProducts));
    this.getCartTotal();
  }
  getCartTotal() {
    this.total = 0;
    for (let x in this.cartProducts) {
      this.total +=
        this.cartProducts[x].item.price * this.cartProducts[x].quantity;
    }
  }
  deleteProduct(index: number) {
    this.cartProducts.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(this.cartProducts));
    this.getCartTotal();
  }
  clearShoppingCart() {
    // this.cartProducts.splice(0, this.cartProducts.length);
    this.cartProducts = [];
    localStorage.setItem('cart', JSON.stringify(this.cartProducts));
    this.getCartTotal();
  }
  addCart() {
    const products = this.cartProducts.map((c) => ({
      id: c.item.id,
      title: c.item.title,
      price: Number(c.item.price), // ensure number
      description: c.item.description,
      category: c.item.category,
      image: c.item.image,
      quantity: Number(c.quantity),
    }));

    // console.log(products);

    let model = {
      id: 100,
      usedId: 5,
      products: products,
    };
    this.cartsService.addCart(model).subscribe({
      next: (res) => {
        console.log(res);
        this.success = true;
      },
    });
  }
}
