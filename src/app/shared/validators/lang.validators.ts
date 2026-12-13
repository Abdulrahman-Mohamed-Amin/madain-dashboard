import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

const ARABIC_LETTER = /[؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿]/;
const LATIN_LETTER = /[A-Za-z]/;

/**
 * Arabic text: must contain Arabic letters and no Latin letters.
 * Numbers, punctuation and new lines are allowed.
 */
export function arabicText(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = (control.value ?? '').toString().trim();
    if (!value) return null;
    if (LATIN_LETTER.test(value) || !ARABIC_LETTER.test(value)) {
      return { arabic: true };
    }
    return null;
  };
}

/**
 * English text: must contain Latin letters and no Arabic letters.
 * Numbers, punctuation and new lines are allowed.
 */
export function englishText(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = (control.value ?? '').toString().trim();
    if (!value) return null;
    if (ARABIC_LETTER.test(value) || !LATIN_LETTER.test(value)) {
      return { english: true };
    }
    return null;
  };
}

/** Rejects values made only of spaces. */
export function notBlank(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (typeof value === 'string' && value.length > 0 && value.trim().length === 0) {
      return { required: true };
    }
    return null;
  };
}
