import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

   constructor(private http: httpClient) {s}

    // Mock
    products = [
          {id:1, name: "Pc", price: "1200", selected:true},
          {id:2, name: "Printer", price:1500, selected: false},
          {id:3, name: "watch", price: 200, selected: false}
    ]

    getAllProducts(): Observable<any> {
       return this.http.get("http://localhost:8083/products");
      // return this.products;
    }

    deleteProduct(prod : any): Observable<any> {
       retrun this.http.delete("http://localhost:8083/products" + prod.id);
      //this.products = this.products.filter((p:any) => p.id !== prod.id);
    }
  }
