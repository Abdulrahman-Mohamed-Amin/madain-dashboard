import { Component, EventEmitter, HostListener, Input, Output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AlertsService } from '../../core/services/alerts/alerts.service';
import { FieldErrorComponent } from '../field-error/field-error.component';
import { MediaPickerComponent, MediaSelection } from '../media-picker/media-picker.component';
import { arabicText, englishText, notBlank } from '../validators/lang.validators';

export interface ContentValue {
  arTitle: string;
  enTitle: string;
  arDescription: string;
  enDescription: string;
  date?: string;
}

export interface ContentSubmit {
  value: ContentValue;
  media: MediaSelection | null;
}

type Lang = 'ar' | 'en';

const TITLE_MAX = 120;
const DESC_MAX = 1500;

/**
 * Shared editor for bilingual content with one media item (services, news).
 * Layout: language tabs in the main column, publish + media panels on the side.
 */
@Component({
  selector: 'app-content-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, FieldErrorComponent, MediaPickerComponent],
  templateUrl: './content-form.component.html',
  styleUrl: './content-form.component.css',
})
export class ContentFormComponent {
  /** Singular noun shown in labels, e.g. "الخدمة" / "الخبر". */
  @Input({ required: true }) noun = '';
  @Input() mode: 'create' | 'edit' = 'create';
  @Input() withDate = false;
  @Input() saving = false;
  @Input() cancelLink = '..';
  @Input() existingImage: string | null = null;
  @Input() existingVideo: string | null = null;

  @Input() set initial(v: Partial<ContentValue> | null) {
    if (!v) return;
    this.form.patchValue({ ...v, date: (v.date ?? '').slice(0, 10) });
    this.form.markAsPristine();
  }

  @Output() save = new EventEmitter<ContentSubmit>();

  readonly titleMax = TITLE_MAX;
  readonly descMax = DESC_MAX;

  lang: Lang = 'ar';
  submitted = false;
  media: MediaSelection | null = null;

  form = new FormGroup({
    arTitle: new FormControl('', { nonNullable: true, validators: [Validators.required, notBlank(), Validators.maxLength(TITLE_MAX), arabicText()] }),
    arDescription: new FormControl('', { nonNullable: true, validators: [Validators.required, notBlank(), Validators.maxLength(DESC_MAX), arabicText()] }),
    enTitle: new FormControl('', { nonNullable: true, validators: [Validators.required, notBlank(), Validators.maxLength(TITLE_MAX), englishText()] }),
    enDescription: new FormControl('', { nonNullable: true, validators: [Validators.required, notBlank(), Validators.maxLength(DESC_MAX), englishText()] }),
    date: new FormControl(new Date().toISOString().slice(0, 10), { nonNullable: true }),
  });

  get c() {
    return this.form.controls;
  }

  get hasAnyMedia(): boolean {
    return !!(this.media?.file || this.existingImage || this.existingVideo);
  }

  get isDirty(): boolean {
    return this.form.dirty || !!this.media?.file;
  }

  get mediaMissing(): boolean {
    return this.submitted && !this.hasAnyMedia;
  }

  /** Show a red dot on a language tab that holds errors (after interaction). */
  tabHasError(lang: Lang): boolean {
    const keys = lang === 'ar' ? ['arTitle', 'arDescription'] : ['enTitle', 'enDescription'];
    return keys.some(k => {
      const ctrl = this.form.get(k)!;
      return ctrl.invalid && ctrl.touched;
    });
  }

  tabComplete(lang: Lang): boolean {
    const keys = lang === 'ar' ? ['arTitle', 'arDescription'] : ['enTitle', 'enDescription'];
    return keys.every(k => this.form.get(k)!.valid);
  }

  len(ctrl: FormControl<string>): number {
    return (ctrl.value ?? '').length;
  }

  onMedia(selection: MediaSelection) {
    this.media = selection;
  }

  @HostListener('document:keydown.control.s', ['$event'])
  @HostListener('document:keydown.meta.s', ['$event'])
  onShortcut(e: Event) {
    e.preventDefault();
    this.submit();
  }

  submit() {
    if (this.saving) return;
    this.submitted = true;

    if (this.withDate) {
      this.c.date.setValidators(Validators.required);
      this.c.date.updateValueAndValidity({ emitEvent: false });
    }
    this.form.markAllAsTouched();

    if (this.form.invalid || !this.hasAnyMedia) {
      // Jump to the language tab that needs attention.
      if (this.tabHasError(this.lang) === false) {
        if (this.tabHasError('ar')) this.lang = 'ar';
        else if (this.tabHasError('en')) this.lang = 'en';
      }
      const what = !this.hasAnyMedia && this.form.valid ? 'أضف صورة أو فيديو قبل الحفظ' : 'راجع الحقول المظللة قبل الحفظ';
      this.alert.toaster(what, 'error');
      return;
    }

    const v = this.form.getRawValue();
    this.save.emit({
      value: {
        arTitle: v.arTitle.trim(),
        enTitle: v.enTitle.trim(),
        arDescription: v.arDescription.trim(),
        enDescription: v.enDescription.trim(),
        ...(this.withDate ? { date: v.date } : {}),
      },
      media: this.media,
    });
  }

  constructor(private alert: AlertsService) { }
}
