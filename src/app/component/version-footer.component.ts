import { Component, computed, effect, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VersionInfoService } from '../service/version-info.service';

@Component({
  selector: 'tdodj-version-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="version-footer" *ngIf="versionInfo() as info">
      VS {{ info.vs_number }} | Last published: {{ info.last_published_date }}
    </footer>
  `,
  styles: [
    `
      .version-footer {
        width: 100vw;
        text-align: center;
        font-size: 0.8rem;
        color: #fff;
        position: fixed;
        bottom: 0;
        left: 0;
        background: transparent;
        z-index: 100;
        letter-spacing: 1px;
        padding: 0.25rem 0;
      }
    `
  ]
})
export class VersionFooterComponent implements OnInit {
  private versionService = inject(VersionInfoService);
  versionInfo = computed(() => this.versionService.getVersionInfo()());

  ngOnInit() {
    this.versionService.fetchVersionInfo();
  }
}
