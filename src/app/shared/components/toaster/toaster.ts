import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { NgClass } from '@angular/common';


import { Toast, ToasterService } from '../../services/toaster.service';


@Component({
  selector: 'app-toaster',
  imports: [NgClass],
  templateUrl: './toaster.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './toaster.scss',
})
export class Toaster {

  private toasterService = inject(ToasterService);

  toasts = this.toasterService.toasts;

  removeToast(id: number) {
    this.toasterService.remove(id);
  }

  //Helper method to return the correct icon object

  getIcon(type: string) {
    switch (type) {
      case 'success': return 'fa-solid fa-circle-check';
      case 'error': return 'fa-solid fa-circle-xmark';
      case 'warning': return 'fa-solid fa-triangle-exclamation';
      default:
        return 'fa-solid fa-circle-info';
    }
  }
}



