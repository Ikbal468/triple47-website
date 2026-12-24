import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { IonButton, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { closeOutline, menuOutline } from 'ionicons/icons';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, IonButton, IonIcon],
  template: `
    <header class="nav">
      <div class="container bar">
        <a routerLink="/home" class="logo mono" (click)="close()"><span class="tag">&lt;/&gt;</span> Triple47</a>

        <nav class="links" aria-label="Main navigation">
          @for (l of links; track l.path) {
            <a [routerLink]="l.path" routerLinkActive="active">{{ l.label }}</a>
          }
        </nav>

        <ion-button class="t47-btn talk" color="primary" size="small" routerLink="/contact">Let's Talk</ion-button>

        <button
          class="burger"
          type="button"
          aria-label="Toggle menu"
          [attr.aria-expanded]="open()"
          (click)="open.set(!open())"
        >
          <ion-icon [name]="open() ? 'close-outline' : 'menu-outline'"></ion-icon>
        </button>
      </div>

      @if (open()) {
        <nav class="drawer" aria-label="Mobile navigation">
          @for (l of links; track l.path) {
            <a [routerLink]="l.path" routerLinkActive="active" (click)="close()">{{ l.label }}</a>
          }
          <ion-button class="t47-btn" color="primary" expand="block" routerLink="/contact" (click)="close()"
            >Let's Talk</ion-button
          >
        </nav>
      }
    </header>
  `,
  styles: `
    .nav {
      position: sticky;
      top: 0;
      z-index: 100;
      background: rgba(9, 13, 22, 0.72);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border-bottom: 1px solid var(--t47-border);
    }
    .bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 64px;
      gap: 16px;
    }
    .logo {
      font-weight: 700;
      font-size: 1.15rem;
      color: var(--t47-text);
      text-decoration: none;
    }
    .tag {
      color: var(--t47-emerald);
    }
    .links {
      display: flex;
      gap: 6px;
    }
    .links a,
    .drawer a {
      color: var(--t47-muted);
      text-decoration: none;
      font-weight: 600;
      padding: 8px 14px;
      border-radius: 8px;
      transition:
        color 0.2s,
        background 0.2s;
    }
    .links a:hover,
    .drawer a:hover {
      color: var(--t47-text);
    }
    .links a.active,
    .drawer a.active {
      color: var(--t47-emerald);
      background: rgba(16, 185, 129, 0.1);
    }
    .burger {
      display: none;
      background: none;
      border: 0;
      color: var(--t47-text);
      font-size: 28px;
      cursor: pointer;
    }
    .drawer {
      display: none;
    }
    @media (max-width: 860px) {
      .links,
      .talk {
        display: none;
      }
      .burger {
        display: block;
      }
      .drawer {
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding: 12px 18px 18px;
        border-top: 1px solid var(--t47-border);
      }
    }
  `,
})
export class NavbarComponent {
  readonly links = [
    { path: '/home', label: 'Home' },
    { path: '/projects', label: 'Projects' },
    { path: '/expertise', label: 'Expertise' },
    { path: '/contact', label: 'Contact' },
  ];
  readonly open = signal(false);

  constructor() {
    addIcons({ menuOutline, closeOutline });
  }

  close(): void {
    this.open.set(false);
  }
}
