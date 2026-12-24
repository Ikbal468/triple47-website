import { Component, effect, input } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonButton, IonContent } from '@ionic/angular';

import { FooterComponent } from '../shared/footer/footer.component';

export const WHATSAPP_NUMBER = '601125486248';
export const PROJECT_TYPES = ['Web Application', 'Static Website', 'WhatsApp Automation Bot', 'Custom System'];
export const TIMELINES = ['Urgent / < 2 Weeks', '2 - 4 Weeks', '1 - 2 Months', 'Flexible'];

export interface BriefValues {
  projectType: string;
  timeline: string;
  name: string;
  brief: string;
}

export function buildWhatsAppUrl(v: BriefValues): string {
  const text = [
    'Hi Triple47! I would like to start a project.',
    '',
    `Name: ${v.name.trim()}`,
    `Project Type: ${v.projectType}`,
    `Timeline: ${v.timeline}`,
    '',
    'Project Brief:',
    v.brief.trim(),
  ].join('\n');
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

@Component({
  selector: 'app-contact',
  templateUrl: 'contact.page.html',
  styleUrls: ['contact.page.scss'],
  imports: [IonContent, IonButton, ReactiveFormsModule, FooterComponent],
})
export class ContactPage {
  /** Bound from the `?service=` query param via withComponentInputBinding. */
  readonly service = input<string>();

  readonly projectTypes = PROJECT_TYPES;
  readonly timelines = TIMELINES;
  readonly directUrl = `https://wa.me/${WHATSAPP_NUMBER}`;

  private readonly fb = new FormBuilder().nonNullable;
  readonly form = this.fb.group({
    projectType: ['', Validators.required],
    timeline: ['', Validators.required],
    name: ['', [Validators.required, Validators.minLength(2)]],
    brief: ['', [Validators.required, Validators.minLength(10)]],
  });

  constructor() {
    effect(() => {
      const s = this.service();
      if (s && PROJECT_TYPES.includes(s)) {
        this.form.controls.projectType.setValue(s);
      }
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    window.open(buildWhatsAppUrl(this.form.getRawValue()), '_blank', 'noopener');
  }

  invalid(name: 'projectType' | 'timeline' | 'name' | 'brief'): boolean {
    const c = this.form.controls[name];
    return c.invalid && c.touched;
  }
}
