import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { DrawerModule } from 'primeng/drawer';
import {FormControl,FormGroup,FormsModule,  ReactiveFormsModule, Validators} from '@angular/forms';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { Product } from '../../../interfaces/product';
@Component({
  selector: 'app-form',
  imports: [
    DrawerModule,
    ButtonModule,
    ReactiveFormsModule,
    FormsModule,
    ToastModule,
  ],
  templateUrl: './form.component.html',
  styleUrl: './form.component.scss',
  providers: [MessageService],
})
export class FormComponent {
  visible: boolean = false;
  product!: FormGroup;
  title!: FormControl;
  category!: FormControl;
  price!: FormControl;
  image!: FormControl;
  description!: FormControl;
  @Input() editproduct?: Product;
  @Output() productAdded = new EventEmitter<Product>();
  @Output() productEdited = new EventEmitter<Product>();
  constructor() {
    this.initFormcontrol();
    this.initFormGroup();
  }
  openDrawer() {
    this.visible = true;
  }
  initFormcontrol() {
    this.title = new FormControl('', [
      Validators.required,
      Validators.minLength(3),
      Validators.maxLength(50),
    ]);

    this.category = new FormControl('', [
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(30),
    ]);

    this.price = new FormControl('', [
      Validators.required,
      Validators.min(1),
      Validators.max(500000),
    ]);

    this.image = new FormControl('', [
      Validators.required,
      Validators.pattern(/(https?:\/\/.*\.(?:png|jpg|jpeg|gif|svg))/i),
    ]);

    this.description = new FormControl('', [
      Validators.required,
      Validators.minLength(10),
      Validators.maxLength(5000),
    ]);
  }
  initFormGroup() {
    this.product = new FormGroup({
      title: this.title,
      category: this.category,
      price: this.price,
      image: this.image,
      description: this.description,
    });
  }
  submit() {
    if (this.product.valid) {
      console.log(this.editproduct);
      
      if (this.editproduct) {
        this.productEdited.emit({ ...this.product.value, id: this.editproduct.id });
        console.log(this.product.value);
      } else {
        this.productAdded.emit(this.product.value);
        
        console.log(this.product.value);
      }
    }
    this.product.reset();
    this.visible = false;
  }
  putValues(editproduct: Product) {
    console.log(editproduct);
    
    if (editproduct) {
      this.product.patchValue({
        title: editproduct.title,
        price: editproduct.price,
        description: editproduct.description,
        category: editproduct.category,
        image: editproduct.image,
      });
    }
  }
}

// da link sora ngrb biha
// https://images.rawpixel.com/image_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIzLTAyL3BmLXMxMTAtcG0tMzEwNC0wMi1tb2NrdXAuanBn.jpg
