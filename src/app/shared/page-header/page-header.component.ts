import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface Crumb { label: string; link?: string; }

/** Standard page header: breadcrumbs, module icon, title, subtitle and actions (projected). */
@Component({
  selector: 'app-page-header',
  standalone: true,
  imports: [RouterLink],
  template: `
    <header class="ds-page-head">
      <div class="ds-page-head__main">
        @if (icon) {
          <span class="ds-tile ds-tile--lg ds-tile--{{ tone }}"><i [class]="icon"></i></span>
        }
        <div>
          @if (crumbs.length) {
            <nav class="ds-crumbs" aria-label="مسار الصفحة">
              @for (c of crumbs; track $index; let last = $last) {
                @if (c.link) { <a [routerLink]="c.link">{{ c.label }}</a> } @else { <span>{{ c.label }}</span> }
                @if (!last) { <i class="pi pi-angle-left"></i> }
              }
            </nav>
          }
          <h1 class="ds-page-head__title">
            {{ title }}
            @if (count !== null) { <span class="ds-badge ds-badge--{{ countTone }}">{{ count }}</span> }
          </h1>
          @if (subtitle) { <p class="ds-page-head__sub">{{ subtitle }}</p> }
        </div>
      </div>
      <div class="ds-page-head__actions"><ng-content /></div>
    </header>
  `,
})
export class PageHeaderComponent {
  @Input({ required: true }) title = '';
  @Input() subtitle = '';
  @Input() icon = '';
  @Input() tone: 'projects' | 'services' | 'news' | 'partners' | 'units' = 'projects';
  @Input() crumbs: Crumb[] = [];
  @Input() count: number | null = null;
  @Input() countTone = 'brand';
}
