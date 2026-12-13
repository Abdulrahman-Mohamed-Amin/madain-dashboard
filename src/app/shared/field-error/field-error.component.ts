import { Component, Input } from '@angular/core';
import { AbstractControl } from '@angular/forms';

/**
 * Shows the first validation message of a control once it has been touched
 * (or the form was submitted, which marks every control as touched).
 */
@Component({
  selector: 'app-field-error',
  standalone: true,
  template: `
    @if (message) {
      <p class="ds-error" role="alert">
        <i class="pi pi-exclamation-circle"></i>
        <span>{{ message }}</span>
      </p>
    }
  `,
  styles: [`
    :host { display: block; }
    :host:empty { display: none; }
  `]
})
export class FieldErrorComponent {
  @Input({ required: true }) control: AbstractControl | null = null;

  get message(): string | null {
    const c = this.control;
    if (!c || !c.invalid || !c.touched) return null;
    const e = c.errors ?? {};

    if (e['required']) return 'هذا الحقل مطلوب';
    if (e['arabic']) return 'اكتب النص باللغة العربية';
    if (e['english']) return 'اكتب النص باللغة الإنجليزية';
    if (e['minlength']) return `الحد الأدنى ${e['minlength'].requiredLength} أحرف`;
    if (e['maxlength']) return `الحد الأقصى ${e['maxlength'].requiredLength} حرف`;
    return 'القيمة غير صحيحة';
  }
}
