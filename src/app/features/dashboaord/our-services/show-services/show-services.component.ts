import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { OurServiceService } from '../../../../core/services/our-services/our-service.service';
import { AlertsService } from '../../../../core/services/alerts/alerts.service';
import { PageHeaderComponent } from '../../../../shared/page-header/page-header.component';
import { ContentListComponent, ContentListItem } from '../../../../shared/content-list/content-list.component';
import { mediaUrl } from '../../../../shared/media-picker/media.utils';

@Component({
  selector: 'app-show-services',
  standalone: true,
  imports: [RouterModule, PageHeaderComponent, ContentListComponent],
  templateUrl: './show-services.component.html',
  styleUrl: './show-services.component.css'
})
export class ShowServicesComponent implements OnInit {
  items: ContentListItem[] = [];
  loading = true;

  constructor(private _service: OurServiceService, private alert: AlertsService) { }

  ngOnInit(): void {
    this._service.getService().subscribe({
      next: res => {
        this.items = res.map(s => ({
          id: s.id,
          title: s.arTitle,
          enTitle: s.enTitle,
          description: s.arDescription,
          image: mediaUrl(s.imagePaths?.[0]),
          video: mediaUrl(s.videoPath),
        }));
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.alert.toaster('تعذّر تحميل الخدمات', 'error');
      },
    });
  }

  async remove(item: ContentListItem) {
    const confirmed = await this.alert.deleteConfirm({
      title: 'حذف الخدمة؟',
      text: `سيتم حذف «${item.title}» نهائياً ولا يمكن التراجع.`
    });
    if (!confirmed) return;

    this._service.deeletService(item.id).subscribe({
      next: () => {
        this.items = this.items.filter(s => s.id !== item.id);
        this.alert.toaster('تم حذف الخدمة', 'success');
      },
      error: () => this.alert.toaster('تعذّر حذف الخدمة', 'error'),
    });
  }
}
