import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonButton, IonContent, IonToast } from '@ionic/angular';

import { DeviceFrameComponent } from '../shared/device-frame/device-frame.component';
import { FooterComponent } from '../shared/footer/footer.component';
import { PhoneMockupComponent } from '../shared/phone-mockup/phone-mockup.component';

import { FILTERS, PROJECTS } from './projects.data';
import type { ProjectFilter } from './projects.data';

@Component({
  selector: 'app-projects',
  templateUrl: 'projects.page.html',
  styleUrls: ['projects.page.scss'],
  imports: [IonContent, IonButton, IonToast, RouterLink, DeviceFrameComponent, FooterComponent, PhoneMockupComponent],
})
export class ProjectsPage {
  readonly filters = FILTERS;
  readonly active = signal<ProjectFilter>('All');
  readonly visible = computed(() => PROJECTS.filter((p) => this.active() === 'All' || p.category === this.active()));

  readonly toastOpen = signal(false);
  readonly toastMessage = signal('');

  select(filter: ProjectFilter): void {
    this.active.set(filter);
  }

  async copy(label: string, value: string): Promise<void> {
    let ok: boolean;
    try {
      await navigator.clipboard.writeText(value);
      ok = true;
    } catch {
      ok = this.legacyCopy(value);
    }
    this.toastMessage.set(ok ? `${label} copied to clipboard` : `Could not copy ${label.toLowerCase()}`);
    this.toastOpen.set(true);
  }

  private legacyCopy(value: string): boolean {
    const area = document.createElement('textarea');
    area.value = value;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try {
      return document.execCommand('copy');
    } catch {
      return false;
    } finally {
      area.remove();
    }
  }
}
