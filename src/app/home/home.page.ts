import { Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonButton, IonContent, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { codeSlashOutline, globeOutline, logoWhatsapp } from 'ionicons/icons';

import { FooterComponent } from '../shared/footer/footer.component';

const LINES = [
  '> Initializing NestJS REST APIs...',
  '> Compiling Angular + Ionic Interfaces...',
  '> Deploying WhatsApp Automation Flows...',
  '> Syncing PostgreSQL schemas...',
  '> All systems operational.',
];

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonContent, IonButton, IonIcon, RouterLink, FooterComponent],
})
export class HomePage {
  readonly typed = signal('');
  readonly capabilities = [
    {
      icon: 'code-slash-outline',
      title: 'Web Applications',
      text: 'Scalable, secure web apps and dashboards built with Angular, Ionic and NestJS.',
    },
    {
      icon: 'globe-outline',
      title: 'Modern Static Websites',
      text: 'Fast, responsive, SEO-friendly websites with clean visual hierarchy that convert visitors.',
    },
    {
      icon: 'logo-whatsapp',
      title: 'Backend & WhatsApp Automation',
      text: 'Custom server-side engines, webhooks and WhatsApp bots that automate the repetitive work.',
    },
  ];

  private timer: ReturnType<typeof setTimeout> | undefined;
  private line = 0;
  private char = 0;
  private deleting = false;

  constructor() {
    addIcons({ codeSlashOutline, globeOutline, logoWhatsapp });
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
    afterNextRender(() => this.tick());
  }

  private tick(): void {
    const current = LINES[this.line];
    let delay = this.deleting ? 20 : 55;

    if (!this.deleting) {
      this.char++;
      if (this.char === current.length) {
        this.deleting = true;
        delay = 1600;
      }
    } else {
      this.char--;
      if (this.char === 0) {
        this.deleting = false;
        this.line = (this.line + 1) % LINES.length;
        delay = 350;
      }
    }
    this.typed.set(current.slice(0, this.char));
    this.timer = setTimeout(() => this.tick(), delay);
  }
}
