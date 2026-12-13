import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertsService } from '../../../../core/services/alerts/alerts.service';
import { OurServiceService } from '../../../../core/services/our-services/our-service.service';
import { ContentFormComponent, ContentSubmit } from '../../../../shared/content-form/content-form.component';
import { PageHeaderComponent } from '../../../../shared/page-header/page-header.component';
import { appendMedia } from '../../../../shared/media-picker/media.utils';

@Component({
  selector: 'app-add-service',
  standalone: true,
  imports: [ContentFormComponent, PageHeaderComponent],
  templateUrl: './add-service.component.html',
  styleUrl: './add-service.component.css'
})
export class AddServiceComponent {
  saving = false;

  constructor(private alert: AlertsService, private _service: OurServiceService, private router: Router) { }

  onSave({ value, media }: ContentSubmit) {
    const formData = new FormData();
    formData.append('arTitle', value.arTitle);
    formData.append('enTitle', value.enTitle);
    formData.append('arDescription', value.arDescription);
    formData.append('enDescription', value.enDescription);
    appendMedia(formData, media);

    this.saving = true;
    this._service.addService(formData).subscribe({
      next: () => {
        this.saving = false;
        this.alert.toaster('تمت إضافة الخدمة', 'success');
        this.router.navigateByUrl('/dashboard/show_services');
      },
      error: () => {
        this.saving = false;
        this.alert.toaster('تعذّر حفظ الخدمة، حاول مرة أخرى', 'error');
      },
    });
  }
}
