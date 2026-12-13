import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AlertsService } from '../../../../core/services/alerts/alerts.service';
import { OurServiceService } from '../../../../core/services/our-services/our-service.service';
import { Service } from '../../../../core/interfaces/service/service';
import { ContentFormComponent, ContentSubmit } from '../../../../shared/content-form/content-form.component';
import { PageHeaderComponent } from '../../../../shared/page-header/page-header.component';
import { EmptyStateComponent } from '../../../../shared/empty-state/empty-state.component';
import { appendMedia, mediaUrl } from '../../../../shared/media-picker/media.utils';

@Component({
  selector: 'app-edit-service',
  standalone: true,
  imports: [ContentFormComponent, PageHeaderComponent, EmptyStateComponent, RouterLink],
  templateUrl: './edit-service.component.html',
  styleUrl: './edit-service.component.css'
})
export class EditServiceComponent implements OnInit {
  currentId = 0;
  service: Service | null = null;
  loading = true;
  saving = false;
  existingImage: string | null = null;
  existingVideo: string | null = null;

  constructor(
    private alert: AlertsService,
    private _service: OurServiceService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.currentId = +this.route.snapshot.params['id'];
    this._service.getService().subscribe({
      next: res => {
        this.loading = false;
        const found = res.find(s => s.id === this.currentId) ?? null;
        this.service = found;
        this.existingImage = mediaUrl(found?.imagePaths?.[0]);
        this.existingVideo = mediaUrl(found?.videoPath);
      },
      error: () => {
        this.loading = false;
        this.alert.toaster('تعذّر تحميل بيانات الخدمة', 'error');
      },
    });
  }

  onSave({ value, media }: ContentSubmit) {
    const formData = new FormData();
    formData.append('arTitle', value.arTitle);
    formData.append('enTitle', value.enTitle);
    formData.append('arDescription', value.arDescription);
    formData.append('enDescription', value.enDescription);
    appendMedia(formData, media, this.service ?? undefined);

    this.saving = true;
    this._service.editService(formData, this.currentId).subscribe({
      next: () => {
        this.saving = false;
        this.alert.toaster('تم حفظ التعديلات', 'success');
        this.router.navigateByUrl('/dashboard/show_services');
      },
      error: () => {
        this.saving = false;
        this.alert.toaster('تعذّر حفظ التعديلات، حاول مرة أخرى', 'error');
      },
    });
  }
}
