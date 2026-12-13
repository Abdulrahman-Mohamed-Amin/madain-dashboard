import { Component, EventEmitter, Input, OnChanges, OnDestroy, Output, SimpleChanges } from '@angular/core';

export type MediaKind = 'image' | 'video';

export interface MediaSelection {
  kind: MediaKind;
  file: File | null;
}

const LIMITS: Record<MediaKind, { mb: number; types: string[]; accept: string; label: string }> = {
  image: {
    mb: 5,
    types: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
    accept: 'image/jpeg,image/png,image/webp,image/gif',
    label: 'JPG، PNG، WEBP — حتى 5 ميجابايت',
  },
  video: {
    mb: 50,
    types: ['video/mp4', 'video/webm', 'video/quicktime'],
    accept: 'video/mp4,video/webm,video/quicktime',
    label: 'MP4، WEBM، MOV — حتى 50 ميجابايت',
  },
};

let uid = 0;

/**
 * Lets the user attach exactly one media item: an image OR a video.
 * Shows the current media (edit mode), a drop zone, and a live preview.
 */
@Component({
  selector: 'app-media-picker',
  standalone: true,
  templateUrl: './media-picker.component.html',
  styleUrl: './media-picker.component.css',
})
export class MediaPickerComponent implements OnChanges, OnDestroy {
  /** Full URL of the image already saved (edit mode). */
  @Input() existingImage: string | null = null;
  /** Full URL of the video already saved (edit mode). */
  @Input() existingVideo: string | null = null;
  /** Show the "required" error (parent sets this after a failed submit). */
  @Input() showRequired = false;

  @Output() selectionChange = new EventEmitter<MediaSelection>();

  readonly inputId = `media-input-${++uid}`;
  kind: MediaKind = 'image';
  file: File | null = null;
  previewUrl: string | null = null;
  fileError: string | null = null;
  dragging = false;
  private userPickedKind = false;

  get limits() {
    return LIMITS[this.kind];
  }

  /** The saved media for the currently selected tab, if any. */
  get existingForKind(): string | null {
    return this.kind === 'image' ? this.existingImage : this.existingVideo;
  }

  /** Saved media of the *other* type, which a new upload will replace. */
  get willReplaceOther(): boolean {
    const other = this.kind === 'image' ? this.existingVideo : this.existingImage;
    return !!other && !this.existingForKind;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if ((changes['existingImage'] || changes['existingVideo']) && !this.userPickedKind && !this.file) {
      this.kind = this.existingVideo && !this.existingImage ? 'video' : 'image';
    }
  }

  ngOnDestroy(): void {
    this.revokePreview();
  }

  setKind(kind: MediaKind) {
    if (kind === this.kind) return;
    this.userPickedKind = true;
    this.kind = kind;
    this.fileError = null;
    if (this.file) this.clearFile();
  }

  onInput(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (file) this.accept(file);
  }

  onDragOver(event: DragEvent) {
    event.preventDefault();
    this.dragging = true;
  }

  onDragLeave(event: DragEvent) {
    event.preventDefault();
    this.dragging = false;
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    this.dragging = false;
    const file = event.dataTransfer?.files?.[0];
    if (!file) return;

    // Switch tab automatically if the user dropped the other type.
    if (file.type.startsWith('video/') && this.kind === 'image') this.kind = 'video';
    if (file.type.startsWith('image/') && this.kind === 'video') this.kind = 'image';
    this.userPickedKind = true;
    this.accept(file);
  }

  clearFile() {
    this.revokePreview();
    this.file = null;
    this.emit();
  }

  formatSize(bytes: number): string {
    if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} ك.ب`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} م.ب`;
  }

  private accept(file: File) {
    const rule = LIMITS[this.kind];
    if (!rule.types.includes(file.type)) {
      this.fileError = this.kind === 'image'
        ? 'صيغة الصورة غير مدعومة. استخدم JPG أو PNG أو WEBP.'
        : 'صيغة الفيديو غير مدعومة. استخدم MP4 أو WEBM أو MOV.';
      return;
    }
    if (file.size > rule.mb * 1024 * 1024) {
      this.fileError = `حجم الملف أكبر من ${rule.mb} ميجابايت.`;
      return;
    }

    this.fileError = null;
    this.revokePreview();
    this.file = file;
    this.previewUrl = URL.createObjectURL(file);
    this.emit();
  }

  private emit() {
    this.selectionChange.emit({ kind: this.kind, file: this.file });
  }

  private revokePreview() {
    if (this.previewUrl) {
      URL.revokeObjectURL(this.previewUrl);
      this.previewUrl = null;
    }
  }
}
