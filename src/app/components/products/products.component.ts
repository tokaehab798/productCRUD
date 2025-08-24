import { Component, inject,  OnInit } from '@angular/core';
import { TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { MainServiceService } from '../../core/services/main-service.service';
import { DeleteComponent } from '../delete/delete.component';
import { EditComponent } from '../edit/edit.component';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { LoaderComponent } from '../../shared/components/loader/loader.component';
import { AddComponent } from '../../shared/components/add/add.component';
import { Product } from '../../interfaces/product';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-products',
  imports: [
    TableModule,
    CommonModule,
    RouterModule,
    ButtonModule,
    ProgressSpinnerModule,
    DeleteComponent,
    EditComponent,
    LoaderComponent,
    AddComponent,
  ],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss',
})
export class ProductsComponent implements OnInit {
  private router = inject(Router);
  private _mainservice = inject(MainServiceService);
  productData: Product[] = [];
  loading = false;
constructor(private cd: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.getproducts();
  }
  getproducts() {
    this.loading = true;
    this._mainservice.getProducts().subscribe({
      next: (res) => {
        this.loading = false;
        this.productData = res;
      },
      error: (err) => {
        this.loading = false;
        console.log(err);
      },
    });
  }
  goto(id: number) {
    this.router.navigateByUrl(`home/product/${id}`);
  }

  onDeleted(id: number) {
    this.productData = this.productData.filter(
      (product: any) => product.id != id
    );
  }

  onAdd(product: Product) {
    this.productData = [...this.productData, product];
  }
  afterEdit(updatedData: Product) {
    this.productData = [...this.productData.map((p) =>
      p.id === updatedData.id ? updatedData : p
    )];
      this.cd.detectChanges();
  }
}
