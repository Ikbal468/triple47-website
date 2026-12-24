import { Component } from '@angular/core';
import { IonContent, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { codeSlashOutline, logoAngular, serverOutline } from 'ionicons/icons';

import { FooterComponent } from '../shared/footer/footer.component';

@Component({
  selector: 'app-expertise',
  imports: [IonContent, IonIcon, FooterComponent],
  template: `
    <ion-content>
      <section class="section">
        <div class="container">
          <span class="eyebrow">Tech Stack</span>
          <h1 class="section-title">Expertise</h1>
          <p class="section-sub">The tools I use to design, build and ship reliable software.</p>

          <div class="stack">
            @for (s of stack; track s.title) {
              <article class="card glass lift">
                <div class="icon"><ion-icon [name]="s.icon"></ion-icon></div>
                <h3>{{ s.title }}</h3>
                <div class="chips">
                  @for (t of s.tech; track t) {
                    <span class="chip mono">{{ t }}</span>
                  }
                </div>
                <p>{{ s.text }}</p>
              </article>
            }
          </div>
        </div>
      </section>

      <section class="section how">
        <div class="container">
          <span class="eyebrow">Process</span>
          <h2 class="section-title">How I Work</h2>
          <ol class="steps">
            @for (w of workflow; track w.no) {
              <li class="step glass lift">
                <span class="no mono">{{ w.no }}</span>
                <h3>{{ w.title }}</h3>
                <p>{{ w.text }}</p>
              </li>
            }
          </ol>
        </div>
      </section>

      <app-footer></app-footer>
    </ion-content>
  `,
  styles: `
    ion-content {
      --background: radial-gradient(800px 400px at 0% 0%, rgba(16, 185, 129, 0.1), transparent 60%), #090d16;
    }
    .stack {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
      margin-top: 32px;
    }
    .card {
      padding: 28px;
    }
    .card h3 {
      margin: 16px 0 12px;
      font-size: 1.1rem;
    }
    .card p,
    .step p {
      margin: 14px 0 0;
      color: var(--t47-muted);
      line-height: 1.7;
    }
    .icon {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      display: grid;
      place-items: center;
      font-size: 24px;
      color: var(--t47-emerald);
      background: rgba(16, 185, 129, 0.12);
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .chip {
      font-size: 0.72rem;
      padding: 4px 10px;
      border-radius: 999px;
      color: var(--t47-cyan);
      border: 1px solid rgba(6, 182, 212, 0.4);
      background: rgba(6, 182, 212, 0.08);
    }
    .steps {
      list-style: none;
      padding: 0;
      margin: 32px 0 0;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
    }
    .step {
      padding: 24px;
    }
    .step h3 {
      margin: 10px 0 0;
      font-size: 1.05rem;
    }
    .no {
      font-size: 1.8rem;
      font-weight: 700;
      color: var(--t47-emerald);
    }
    @media (max-width: 1000px) {
      .stack {
        grid-template-columns: 1fr;
      }
      .steps {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    @media (max-width: 600px) {
      .steps {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class ExpertisePage {
  readonly stack = [
    {
      icon: 'logo-angular',
      title: 'Frontend & Cross-Platform',
      tech: ['Angular', 'Ionic'],
      text: 'Building fast, responsive, and user-centric web and mobile interfaces. Leveraging Angular’s modular architecture paired with Ionic’s flexible UI components to deliver seamless experiences across all screen sizes.',
    },
    {
      icon: 'server-outline',
      title: 'Backend & API Architecture',
      tech: ['NestJS'],
      text: 'Engineering secure, scalable, and maintainable server-side systems and RESTful APIs. Powered by TypeScript to handle complex business logic, IoT integrations, and automated workflows.',
    },
    {
      icon: 'code-slash-outline',
      title: 'Database Management',
      tech: ['PostgreSQL', 'MySQL', 'SQLite'],
      text: 'Designing efficient data architectures tailored to project scale—from relational, enterprise-grade data handling with PostgreSQL and MySQL to lightweight, high-speed local storage with SQLite.',
    },
  ];

  readonly workflow = [
    {
      no: '01',
      title: 'Discovery & Requirements',
      text: 'We clarify goals, users, scope and constraints before any code is written.',
    },
    {
      no: '02',
      title: 'Architecture & UI Blueprint',
      text: 'System design, data models and interface wireframes agreed up front.',
    },
    {
      no: '03',
      title: 'Agile Engineering',
      text: 'Iterative builds with regular demos so you see progress and can steer early.',
    },
    {
      no: '04',
      title: 'Deployment & Handover',
      text: 'Production release, documentation and a smooth handover for ongoing use.',
    },
  ];

  constructor() {
    addIcons({ logoAngular, serverOutline, codeSlashOutline });
  }
}
