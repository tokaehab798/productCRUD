import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { MainServiceService } from '../../core/services/main-service.service';
@Component({
  selector: 'app-delete',
  imports: [CommonModule, RouterModule, ConfirmDialog, ToastModule, ButtonModule],
  templateUrl: './delete.component.html',
  styleUrl: './delete.component.scss',
  providers: [ConfirmationService, MessageService]
})
export class DeleteComponent {
  private _confirmationService = inject(ConfirmationService)
  private _messageService = inject(MessageService)
  private _mainservice = inject(MainServiceService)
  @Input() productid!: any
  @Output() deletedid = new EventEmitter<number>()
  confirmDelete(id: number) {
    this._confirmationService.confirm({
      message: 'Do you want to delete this record?',
      header: 'Danger Zone',
      icon: 'pi pi-info-circle',
      rejectLabel: 'Cancel',
      rejectButtonProps: {
        label: 'Cancel',
        severity: 'secondary',
      },
      acceptButtonProps: {
        label: 'Delete',
        severity: 'danger',
      },
      accept: () => {
        this._messageService.add({ severity: 'info', summary: 'Confirmed', detail: 'Record deleted' });
        this.deleteProduct(id)
      },
      reject: () => {
        this._messageService.add({ severity: 'error', summary: 'Rejected', detail: 'Your item doesnt deleted' });
      },
    });
  }
  deleteProduct(id: number) {
    this._mainservice.deleteProduct(id).subscribe({
      next: () => {
        this.deletedid.emit(id);
      },
      error: (err) => {
        console.log(err)
      }
    })
  }
}