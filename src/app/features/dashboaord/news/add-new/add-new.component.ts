import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertsService } from '../../../../core/services/alerts/alerts.service';
import { NewsService } from '../../../../core/services/news/news.service';
import { ContentFormComponent, ContentSubmit } from '../../../../shared/content-form/content-form.component';
import { PageHeaderComponent } from '../../../../shared/page-header/page-header.component';
import { appendMedia } from '../../../../shared/media-picker/media.utils';

@Component({
  selector: 'app-add-new',
  standalone: true,
  imports: [ContentFormComponent, PageHeaderComponent],
  templateUrl: './add-new.component.html',
  styleUrl: './add-new.component.css'
})
export class AddNewComponent {
  saving = false;

  constructor(private alert: AlertsService, private _news: NewsService, private router: Router) { }

  onSave({ value, media }: ContentSubmit) {
    const formData = new FormData();
    formData.append('arTitle', value.arTitle);
    formData.append('enTitle', value.enTitle);
    formData.append('arDescription', value.arDescription);
    formData.append('enDescription', value.enDescription);
    formData.append('date', value.date ?? '');
    appendMedia(formData, media);

    this.saving = true;
    this._news.addNew(formData).subscribe({
      next: () => {
        this.saving = false;
        this.alert.toaster('تم نشر الخبر', 'success');
        this.router.navigateByUrl('/dashboard/show_news');
      },
      error: () => {
        this.saving = false;
        this.alert.toaster('تعذّر حفظ الخبر، حاول مرة أخرى', 'error');
      },
    });
  }
}
