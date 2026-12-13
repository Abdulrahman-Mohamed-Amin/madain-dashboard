import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { NewsService } from '../../../core/services/news/news.service';
import { OurServiceService } from '../../../core/services/our-services/our-service.service';
import { ProjectsService } from '../../../core/services/projects/projects.service';
import { News } from '../../../core/interfaces/news/new';
import { Service } from '../../../core/interfaces/service/service';
import { EmptyStateComponent } from '../../../shared/empty-state/empty-state.component';
import { mediaUrl } from '../../../shared/media-picker/media.utils';

interface Stat {
  label: string;
  value: number;
  icon: string;
  tone: string;
  link: string;
  hint: string;
}

@Component({
  selector: 'app-hello',
  standalone: true,
  imports: [RouterModule, EmptyStateComponent],
  templateUrl: './hello.component.html',
  styleUrl: './hello.component.css'
})
export class HelloComponent implements OnInit {
  loading = true;
  news: News[] = [];
  services: Service[] = [];
  projects: any[] = [];
  stats: Stat[] = [];

  readonly mediaUrl = mediaUrl;
  readonly greeting = new Date().getHours() < 12 ? 'صباح الخير' : 'مساء الخير';
  readonly today = new Date().toLocaleDateString('ar-EG-u-nu-latn', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  readonly quickActions = [
    { label: 'مشروع جديد', sub: 'أضف مشروعاً عقارياً', icon: 'pi pi-building', tone: 'projects', link: '/dashboard/add_project' },
    { label: 'خدمة جديدة', sub: 'أضف خدمة للموقع', icon: 'pi pi-th-large', tone: 'services', link: '/dashboard/add_service' },
    { label: 'خبر جديد', sub: 'انشر خبراً أو إعلاناً', icon: 'pi pi-megaphone', tone: 'news', link: '/dashboard/add_new' },
    { label: 'شركاء النجاح', sub: 'إدارة شعارات الشركاء', icon: 'pi pi-users', tone: 'partners', link: '/dashboard/partner' },
  ];

  constructor(private _news: NewsService, private _service: OurServiceService, private _projects: ProjectsService) { }

  ngOnInit(): void {
    forkJoin({
      news: this._news.getNews().pipe(catchError(() => of([] as News[]))),
      services: this._service.getService().pipe(catchError(() => of([] as Service[]))),
      projects: this._projects.getAllProjects().pipe(catchError(() => of([] as any[]))),
    }).subscribe(({ news, services, projects }) => {
      this.news = [...news].sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));
      this.services = services;
      this.projects = projects ?? [];
      this.buildStats();
      this.loading = false;
    });
  }

  get latestNews(): News[] {
    return this.news.slice(0, 4);
  }

  get latestProjects(): any[] {
    return this.projects.slice(0, 5);
  }

  isReady(p: any): boolean {
    return p?.projectStatusArName === 'جاهز';
  }

  formatDate(value?: string): string {
    if (!value) return '';
    const d = new Date(value);
    if (isNaN(d.getTime())) return value;
    return d.toLocaleDateString('ar-EG-u-nu-latn', { month: 'short', day: 'numeric' });
  }

  private buildStats() {
    const units = this.projects.reduce((sum, p) => sum + (+p?.unitsCount || 0), 0);
    const buildings = this.projects.reduce((sum, p) => sum + (+p?.buildingCount || 0), 0);
    const videos = [...this.news, ...this.services].filter(i => !!i.videoPath).length;

    this.stats = [
      { label: 'المشاريع', value: this.projects.length, icon: 'pi pi-building', tone: 'projects', link: '/dashboard/show_projects', hint: `${buildings} مبنى` },
      { label: 'الوحدات', value: units, icon: 'pi pi-home', tone: 'units', link: '/dashboard/show_projects', hint: 'في كل المشاريع' },
      { label: 'الخدمات', value: this.services.length, icon: 'pi pi-th-large', tone: 'services', link: '/dashboard/show_services', hint: 'معروضة على الموقع' },
      { label: 'الأخبار', value: this.news.length, icon: 'pi pi-megaphone', tone: 'news', link: '/dashboard/show_news', hint: `${videos} محتوى فيديو` },
    ];
  }
}
