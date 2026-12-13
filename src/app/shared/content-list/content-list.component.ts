import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EmptyStateComponent } from '../empty-state/empty-state.component';

export interface ContentListItem {
  id: number;
  title: string;
  enTitle: string;
  description: string;
  image: string | null;
  video: string | null;
  date?: string;
}

type View = 'grid' | 'list';
type Filter = 'all' | 'image' | 'video';

const VIEW_KEY = 'madain.contentView';

/** Searchable grid / list of bilingual media content (services, news). */
@Component({
  selector: 'app-content-list',
  standalone: true,
  imports: [RouterLink, EmptyStateComponent],
  templateUrl: './content-list.component.html',
  styleUrl: './content-list.component.css',
})
export class ContentListComponent {
  @Input() items: ContentListItem[] = [];
  @Input() loading = true;
  /** e.g. "خدمة" / "خبر" */
  @Input({ required: true }) noun = '';
  /** e.g. "خدمات" / "أخبار" */
  @Input({ required: true }) plural = '';
  @Input() icon = 'pi pi-inbox';
  @Input() tone = 'projects';
  @Input({ required: true }) addLink = '';
  @Input({ required: true }) editBase = '';

  @Output() remove = new EventEmitter<ContentListItem>();

  query = '';
  filter: Filter = 'all';
  view: View = this.readView();
  readonly skeletons = Array.from({ length: 6 });

  get filtered(): ContentListItem[] {
    const q = this.query.trim().toLowerCase();
    return this.items.filter(i => {
      if (this.filter === 'video' && !i.video) return false;
      if (this.filter === 'image' && i.video) return false;
      if (!q) return true;
      return i.title.toLowerCase().includes(q) || i.enTitle.toLowerCase().includes(q);
    });
  }

  get hasDate(): boolean {
    return this.items.some(i => i.date !== undefined);
  }

  get videoCount(): number {
    return this.items.filter(i => i.video).length;
  }

  setView(v: View) {
    this.view = v;
    try { localStorage.setItem(VIEW_KEY, v); } catch { /* storage unavailable */ }
  }

  onSearch(e: Event) {
    this.query = (e.target as HTMLInputElement).value;
  }

  clearFilters() {
    this.query = '';
    this.filter = 'all';
  }

  formatDate(value?: string): string {
    if (!value) return '';
    const d = new Date(value);
    if (isNaN(d.getTime())) return value;
    return d.toLocaleDateString('ar-EG-u-nu-latn', { year: 'numeric', month: 'short', day: 'numeric' });
  }

  private readView(): View {
    try {
      return localStorage.getItem(VIEW_KEY) === 'list' ? 'list' : 'grid';
    } catch {
      return 'grid';
    }
  }
}
