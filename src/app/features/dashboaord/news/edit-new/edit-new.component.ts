import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { NewsService } from '../../../../core/services/news/news.service';
import { News } from '../../../../core/interfaces/news/new';
import { AlertsService } from '../../../../core/services/alerts/alerts.service';
import { ContentFormComponent, ContentSubmit } from '../../../../shared/content-form/content-form.component';
import { PageHeaderComponent } from '../../../../shared/page-header/page-header.component';
import { EmptyStateComponent } from '../../../../shared/empty-state/empty-state.component';
import { appendMedia, mediaUrl } from '../../../../shared/media-picker/media.utils';

@Component({
  selector: 'app-edit-new',
  standalone: true,
  imports: [ContentFormComponent, PageHeaderComponent, EmptyStateComponent, RouterModule],
  templateUrl: './edit-new.component.html',
  styleUrl: './edit-new.component.css'
})
export class EditNewComponent implements OnInit {
  currentId = 0;
  item: News | null = null;
  loading = true;
  saving = false;
  existingImage: string | null = null;
  existingVideo: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private _news: NewsService,
    private alert: AlertsService
  ) { }

  ngOnInit(): void {
    this.currentId = +this.route.snapshot.params['id'];
    this._news.getNews().subscribe({
      next: res => {
        this.loading = false;
        const found = res.find(n => n.id === this.currentId) ?? null;
        this.item = found;
        this.existingImage = mediaUrl(found?.imagePaths?.[0]);
        this.existingVideo = mediaUrl(found?.videoPath);
      },
      error: () => {
        this.loading = false;
        this.alert.toaster('تعذّر تحميل بيانات الخبر', 'error');
      },
    });
  }

  onSave({ value, media }: ContentSubmit) {
    const formData = new FormData();
    formData.append('arTitle', value.arTitle);
    formData.append('enTitle', value.enTitle);
    formData.append('arDescription', value.arDescription);
    formData.append('enDescription', value.enDescription);
    formData.append('date', value.date ?? '');
    appendMedia(formData, media, this.item ?? undefined);

    this.saving = true;
    this._news.editNew(this.currentId, formData).subscribe({
      next: () => {
        this.saving = false;
        this.alert.toaster('تم حفظ التعديلات', 'success');
        this.router.navigateByUrl('/dashboard/show_news');
      },
      error: () => {
        this.saving = false;
        this.alert.toaster('تعذّر حفظ التعديلات، حاول مرة أخرى', 'error');
      },
    });
  }
}
