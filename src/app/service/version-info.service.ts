import { Injectable, signal } from '@angular/core';
import { API_BASE_URL } from '../api-config';

export interface VersionInfo {
  vs_number: string;
  last_published_date: string;
}

@Injectable({ providedIn: 'root' })
export class VersionInfoService {
  private versionInfo = signal<VersionInfo | null>(null);

  getVersionInfo() {
    return this.versionInfo;
  }

  async fetchVersionInfo() {
    try {
      const response = await fetch(`${API_BASE_URL}/api/version`);
      if (!response.ok) throw new Error('Failed to fetch version info');
      const data = await response.json();
      this.versionInfo.set({
        vs_number: data.vs_number,
        last_published_date: data.last_published_date,
      });
    } catch (err) {
      // Optionally handle error or set fallback
      this.versionInfo.set({
        vs_number: 'N/A',
        last_published_date: 'N/A',
      });
    }
  }
}
