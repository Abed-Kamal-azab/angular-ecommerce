import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CartsService {
  http = inject(HttpClient);

  addCart(payload: any) {
    return this.http.post(environment.baseApi + 'carts', payload);
  }
}
