import { Component, HostListener } from '@angular/core';
import { ActivatedRoute, NavigationCancel, NavigationEnd, NavigationError, NavigationStart, Router, RouterModule } from '@angular/router';
import { LoaderComponent } from '../../../shared/loader/loader.component';
import { LoaderService } from '../../../core/services/loader/loader.service';
import { AuthService } from '../../../core/services/AUth/auth.service';

interface NavChild { label: string; link: string; }
interface NavItem {
  key: string;
  label: string;
  icon: string;
  tone: string;
  link?: string;
  children?: NavChild[];
  /** URL prefixes that belong to this item (keeps it highlighted on edit pages). */
  match: string[];
}
interface NavGroup { label?: string; items: NavItem[]; }

@Component({
  selector: 'app-dash',
  standalone: true,
  imports: [LoaderComponent, RouterModule],
  templateUrl: './dash.component.html',
  styleUrl: './dash.component.css'
})
export class DashComponent {
  openMenu: string | null = null;
  mobileOpen = false;
  pageTitle = '';
  pageSection = '';
  currentUrl = '';
  readonly today = new Date().toLocaleDateString('ar-EG-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'long' });

  readonly nav: NavGroup[] = [
    {
      items: [
        { key: 'home', label: 'الرئيسية', icon: 'pi pi-home', tone: 'brand', link: './hello', match: ['/dashboard/hello'] },
      ],
    },
    {
      label: 'العقارات',
      items: [
        {
          key: 'projects', label: 'المشاريع', icon: 'pi pi-building', tone: 'projects',
          match: ['/dashboard/show_projects', '/dashboard/add_project', '/dashboard/edit_project', '/dashboard/project_detils', '/dashboard/add_build', '/dashboard/edit_build', '/dashboard/show_buildings', '/dashboard/add_unit', '/dashboard/edit_unit'],
          children: [
            { label: 'كل المشاريع', link: './show_projects' },
            { label: 'إضافة مشروع', link: './add_project' },
          ],
        },
        { key: 'status', label: 'حالات المشاريع', icon: 'pi pi-chart-pie', tone: 'projects', link: './project_status', match: ['/dashboard/project_status'] },
        { key: 'types', label: 'أنواع المشاريع', icon: 'pi pi-tags', tone: 'projects', link: './project_type', match: ['/dashboard/project_type'] },
      ],
    },
    {
      label: 'المحتوى',
      items: [
        {
          key: 'services', label: 'الخدمات', icon: 'pi pi-th-large', tone: 'services',
          match: ['/dashboard/show_services', '/dashboard/add_service', '/dashboard/edit_service'],
          children: [
            { label: 'كل الخدمات', link: './show_services' },
            { label: 'إضافة خدمة', link: './add_service' },
          ],
        },
        {
          key: 'news', label: 'الأخبار', icon: 'pi pi-megaphone', tone: 'news',
          match: ['/dashboard/show_news', '/dashboard/add_new', '/dashboard/edit_new'],
          children: [
            { label: 'كل الأخبار', link: './show_news' },
            { label: 'إضافة خبر', link: './add_new' },
          ],
        },
        { key: 'partners', label: 'شركاء النجاح', icon: 'pi pi-users', tone: 'partners', link: './partner', match: ['/dashboard/partner'] },
      ],
    },
  ];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private loader: LoaderService,
    private auth: AuthService
  ) {
    this.syncFromRoute(this.router.url);

    this.router.events.subscribe(event => {
      if (event instanceof NavigationStart) {
        this.loader.show();
      }
      if (event instanceof NavigationEnd) {
        this.syncFromRoute(event.urlAfterRedirects);
        this.mobileOpen = false;
      }
      if (event instanceof NavigationEnd || event instanceof NavigationCancel || event instanceof NavigationError) {
        setTimeout(() => this.loader.hide(), 250);
      }
    });
  }

  isActive(item: NavItem): boolean {
    return item.match.some(m => this.currentUrl.startsWith(m));
  }

  toggle(menu: string) {
    this.openMenu = this.openMenu === menu ? null : menu;
  }

  @HostListener('document:keydown.escape')
  closeMobile() {
    this.mobileOpen = false;
  }

  logout() {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }

  private syncFromRoute(url: string) {
    this.currentUrl = url.split('?')[0];

    let r = this.route;
    while (r.firstChild) r = r.firstChild;
    const data = r.snapshot?.data ?? {};
    this.pageTitle = data['title'] ?? 'لوحة التحكم';
    this.pageSection = data['section'] ?? '';

    // Auto-expand the group that owns the current page.
    const owner = this.nav.flatMap(g => g.items).find(i => i.children && this.isActive(i));
    if (owner) this.openMenu = owner.key;
  }
}
