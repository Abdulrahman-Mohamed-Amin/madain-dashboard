import { Component, OnInit } from '@angular/core';
import { TestemonilsService } from '../../../core/services/test/testemonils.service';
import { AlertsService } from '../../../core/services/alerts/alerts.service';
import { environment } from '../../../../environments/environment';
import { FormControl, FormGroup, ɵInternalFormsSharedModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-partner',
  standalone: true,
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule],
  templateUrl: './partner.component.html',
  styleUrl: './partner.component.css'
})
export class PartnerComponent implements OnInit {

  imgs: any[] = []
  url = environment.mediaUrl

  img: File | null = null;
  previewUrl: string | null = null;

  loading = false;
  uploading = false;
  isDragging = false;

  addForm: FormGroup = new FormGroup({
    id: new FormControl('1'),
    img: new FormControl(null),
  })

  constructor(private _servise: TestemonilsService, private alert: AlertsService) { }

  ngOnInit(): void {
    this.get()
  }

  get() {
    this.loading = true;
    this._servise.get().subscribe({
      next: res => this.imgs = res,
      complete: () => this.loading = false
    })
  }

  add() {
    if (!this.img || this.uploading) return;

    const formData = new FormData();
    formData.append("id", this.addForm.value.id);
    formData.append("imageFile", this.img);

    this.uploading = true;

    this._servise.add(formData).subscribe({
      next: () => {
        this.alert.toaster('تمت إضافة الصورة بنجاح', 'success');
        this.resetForm();
        this.get();
      },
      error: () => {
        this.alert.toaster('حدث خطأ أثناء رفع الصورة', 'error');
        this.uploading = false;
      },
      complete: () => this.uploading = false
    });
  }

  async deleteImage(id: number, idx: number) {
    const confirmed = await this.alert.deleteConfirm({
      title: 'هل تريد حذف هذه الصورة؟',
      text: 'لا يمكن التراجع بعد الحذف'
    });

    if (!confirmed) return;

    this._servise.delete(id).subscribe({
      next: () => {
        this.imgs.splice(idx, 1);
        this.alert.success('تم حذف الصورة بنجاح');
      }
    })
  }

  onImgChange(e: Event) {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    this.setFile(file);
  }

  onDrop(e: DragEvent) {
    e.preventDefault();
    this.isDragging = false;
    const file = e.dataTransfer?.files?.[0] ?? null;
    if (file) this.setFile(file);
  }

  onDragOver(e: DragEvent) {
    e.preventDefault();
    this.isDragging = true;
  }

  onDragLeave() {
    this.isDragging = false;
  }

  private setFile(file: File | null) {
    if (this.previewUrl) URL.revokeObjectURL(this.previewUrl);
    this.img = file;
    this.previewUrl = file ? URL.createObjectURL(file) : null;
    this.addForm.get('img')?.setValue(file);
  }

  private resetForm() {
    if (this.previewUrl) URL.revokeObjectURL(this.previewUrl);
    this.img = null;
    this.previewUrl = null;
    this.addForm.get('img')?.setValue(null);
  }
}
