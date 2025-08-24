import {
  Component,
  EventEmitter,
  inject,
  Input,
  Output,
} from '@angular/core';
import { FormComponent } from '../../shared/components/form/form.component';
import { MainServiceService } from '../../core/services/main-service.service';
import { Product } from '../../interfaces/product';

@Component({
  selector: 'app-edit',
  imports: [FormComponent],
  templateUrl: './edit.component.html',
  styleUrl: './edit.component.scss',
})
export class EditComponent {
  @Input() product!: Product;
  @Output() productAfterEdit = new EventEmitter<Product>();
  
  private _mainservice = inject(MainServiceService);
  editproduct(data:Product) {
    this._mainservice.updateProduct(data, this.product.id).subscribe({
      next: (updatedData) => {
        this.productAfterEdit.emit(updatedData);
        console.log('UpdatedData from API:', updatedData);
      },
      error: (err) => {
        console.error('Error updating product:', err);
      },
    });
  }
}
