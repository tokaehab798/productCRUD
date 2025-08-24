import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MainServiceService } from '../../core/services/main-service.service';
import { LoaderComponent } from "../../shared/components/loader/loader.component";
import { Product } from '../../interfaces/product';

@Component({
  selector: 'app-product-details',
  imports: [RouterModule, LoaderComponent],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.scss',
})
export class ProductDetailsComponent {
  _activeRoute = inject(ActivatedRoute);
  _mainservice = inject(MainServiceService);
  id:number = Number(this._activeRoute.snapshot.paramMap.get('id'));
  product!: Product;
  loading: boolean = false;

  ngOnInit() {

      this.getProductDetails(this.id);
   

  }
  getProductDetails(id: number) {
    this.loading = true;
    this._mainservice.getProductDetails(id).subscribe({
      next: (res) => {
        this.loading = false;
        this.product = res;
      },
      error: (err) => {
        this.loading = false;

        console.log(err);
      },
    });
  }
}
