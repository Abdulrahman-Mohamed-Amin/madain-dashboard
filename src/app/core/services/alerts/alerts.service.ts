import { Injectable } from '@angular/core';
import { Notyf } from 'notyf';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class AlertsService {
  private notyf?: Notyf;

  private get toast(): Notyf {
    this.notyf ??= new Notyf({
      duration: 3200,
      position: { x: 'left', y: 'top' },
      ripple: false,
      dismissible: true,
      types: [
        { type: 'success', background: '#0E7A50', icon: { className: 'pi pi-check-circle', tagName: 'i', color: '#fff' } },
        { type: 'error', background: '#B3281D', icon: { className: 'pi pi-exclamation-circle', tagName: 'i', color: '#fff' } },
      ],
    });
    return this.notyf;
  }

  deleteConfirm(option: { title: string, text: string }): Promise<boolean> {
    return Swal.fire({
      title: option.title,
      text: option.text,
      icon: 'warning',
      iconColor: '#CE8F64',
      showCancelButton: true,
      cancelButtonText: 'إلغاء',
      confirmButtonText: 'نعم، احذف',
      confirmButtonColor: '#B3281D',
      reverseButtons: true,
      focusCancel: true,
    }).then(res => res.isConfirmed);
  }

  success(msg = 'تمت الإزالة بنجاح') {
    return Swal.fire({
      title: msg,
      icon: 'success',
      iconColor: '#16A06A',
      timer: 1200,
      showConfirmButton: false,
    });
  }

  toaster(msg: string, choice: string) {
    if (choice === 'success') {
      this.toast.success(msg);
    } else {
      this.toast.error(msg);
    }
  }
}
