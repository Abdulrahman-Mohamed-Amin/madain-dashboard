import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  template: `
    <div class="ds-empty">
      <span class="ds-tile ds-tile--lg ds-tile--{{ tone }}"><i [class]="icon"></i></span>
      <h3 class="ds-empty__title">{{ title }}</h3>
      @if (text) { <p class="ds-empty__text">{{ text }}</p> }
      <ng-content />
    </div>
  `,
})
export class EmptyStateComponent {
  @Input() icon = 'pi pi-inbox';
  @Input() tone = 'projects';
  @Input({ required: true }) title = '';
  @Input() text = '';
}
