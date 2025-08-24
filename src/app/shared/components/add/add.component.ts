import { Component, EventEmitter, inject, Output} from '@angular/core';
import { FormComponent } from "../form/form.component";
import { MainServiceService } from '../../../core/services/main-service.service';
import { Product } from '../../../interfaces/product';

@Component({
  selector: 'app-add',
  imports: [FormComponent],
  templateUrl: './add.component.html',
  styleUrl: './add.component.scss'
})
export class AddComponent {
  @Output() sendDataToProducts = new EventEmitter<Product>()
    private _mainservice = inject(MainServiceService)
  

  add(product:Product){
    this._mainservice.addNewProduct(product).subscribe({
      next:(res:Product)=>{
        console.log(res);
        this.sendDataToProducts.emit(res)
        
      },
      error(err) {
        console.log(err);
        
      },
    })
  }

}
