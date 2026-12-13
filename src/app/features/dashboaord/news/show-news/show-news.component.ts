import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NewsService } from '../../../../core/services/news/news.service';
import { AlertsService } from '../../../../core/services/alerts/alerts.service';
import { PageHeaderComponent } from '../../../../shared/page-header/page-header.component';
import { ContentListComponent, ContentListItem } from '../../../../shared/content-list/content-list.component';
import { mediaUrl } from '../../../../shared/media-picker/media.utils';

@Component({
  selector: 'app-show-news',
  standalone: true,
  imports: [RouterLink, PageHeaderComponent, ContentListComponent],
  templateUrl: './show-news.component.html',
  styleUrl: './show-news.component.css'
})
export class ShowNewsComponent implements OnInit {
  items: ContentListItem[] = [];
  loading = true;

  constructor(private _news: NewsService, private alert: AlertsService) { }

  ngOnInit(): void {
    this._news.getNews().subscribe({
      next: res => {
        this.items = [...res]
          .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))
          .map(n => ({
            id: n.id,
            title: n.arTitle,
            enTitle: n.enTitle,
            description: n.arDescription,
            image: mediaUrl(n.imagePaths?.[0]),
            video: mediaUrl(n.videoPath),
            date: n.date,
          }));
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.alert.toaster('تعذّر تحميل الأخبار', 'error');
      },
    });
  }

  async remove(item: ContentListItem) {
    const confirmed = await this.alert.deleteConfirm({
      title: 'حذف الخبر؟',
      text: `سيتم حذف «${item.title}» نهائياً ولا يمكن التراجع.`
    });
    if (!confirmed) return;

    this._news.deleteNew(item.id).subscribe({
      next: () => {
        this.items = this.items.filter(n => n.id !== item.id);
        this.alert.toaster('تم حذف الخبر', 'success');
      },
      error: () => this.alert.toaster('تعذّر حذف الخبر', 'error'),
    });
  }
}
