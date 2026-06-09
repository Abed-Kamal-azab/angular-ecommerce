import { Component, EventEmitter, input, Input, Output } from '@angular/core';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product',
  standalone: false,
  templateUrl: './product.component.html',
  styleUrl: './product.component.scss',
})
export class ProductComponent {
  @Input() data!: Product;
  @Output() item = new EventEmitter();
  addButton: boolean = false;
  amount: number = 0;

  add() {
    if (this.amount > 0) {
      this.item.emit({
        item: this.data,
        quantity: this.amount,
      });
      // console.log(this.amount);
    } else {
      alert('Amount should be at least 1');
    }
  }
}
