import { Component, OnInit } from '@angular/core';
import {NgForOf, NgIf} from '@angular/common';
import { ProductService } from '../service/product-service';

@Component({
  imports: [NgForOf, NgIf],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products implements OnInit{
 products: any;

 constructor(private productService: ProductService) {
 }

  ngOnInit(): void {
   this.getAllProducts();
  }

  getAllProducts(): void {
   this.productService.getAllProducts().subscribe({
     next: resp => {
       this.products = resp;
     },
     error: err => {
       console.log(err);
       }
     });
   }

   handleDelete(prod: any): void {
     let popup = confirm('êtes vous sure de vouloir supprimer?');
     if(popup==true) {
         this.productService.deleteProduct(prod).subscribe({
           next: value => {
             this.getAllProducts();
           },
           error : err => {
             console.log(err);
             }
           });
          this.getAllProducts();
     }
   }


}
