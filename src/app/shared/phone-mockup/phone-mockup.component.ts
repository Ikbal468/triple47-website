import { Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';

interface ChatStep {
  from: 'in' | 'out' | 'sys';
  text: string;
}

const SCRIPT: ChatStep[] = [
  { from: 'in', text: 'Hi! Are you open today?' },
  { from: 'out', text: '🤖 Hello! Yes, we are open 9AM - 10PM. How can I help?' },
  { from: 'in', text: 'Sent you the wrong address, deleting...' },
  { from: 'sys', text: '🛡️ Anti-deletion: captured "Sent you the wrong address"' },
];

@Component({
  selector: 'app-phone-mockup',
  template: `
    <div class="phone">
      <div class="notch"></div>
      <div class="screen">
        <div class="head">
          <span class="avatar mono">&lt;/&gt;</span>
          <div>
            <strong>Triple47 Bot</strong>
            <small><span class="pulse-dot"></span> online</small>
          </div>
        </div>
        <div class="chat" aria-live="polite">
          @for (m of messages(); track $index) {
            <div
              class="bubble"
              [class.in]="m.from === 'in'"
              [class.out]="m.from === 'out'"
              [class.sys]="m.from === 'sys'"
            >
              {{ m.text }}
            </div>
          }
          @if (typing()) {
            <div class="bubble out typing"><i></i><i></i><i></i></div>
          }
        </div>
      </div>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .phone {
      width: 250px;
      margin: 0 auto;
      border-radius: 34px;
      padding: 10px;
      background: #0b101b;
      border: 2px solid #1f2937;
      box-shadow:
        0 20px 50px rgba(0, 0, 0, 0.5),
        0 0 30px rgba(16, 185, 129, 0.12);
      position: relative;
    }
    .notch {
      position: absolute;
      top: 14px;
      left: 50%;
      transform: translateX(-50%);
      width: 70px;
      height: 16px;
      background: #000;
      border-radius: 10px;
      z-index: 2;
    }
    .screen {
      border-radius: 26px;
      overflow: hidden;
      background: #0a1210;
      height: 400px;
      display: flex;
      flex-direction: column;
    }
    .head {
      display: flex;
      gap: 10px;
      align-items: center;
      padding: 34px 14px 10px;
      background: #0f1f1a;
      font-size: 0.82rem;
    }
    .head small {
      display: flex;
      align-items: center;
      gap: 6px;
      color: var(--t47-muted);
      font-size: 0.68rem;
    }
    .head .pulse-dot {
      width: 7px;
      height: 7px;
    }
    .avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: var(--t47-emerald);
      color: #04120d;
      display: grid;
      place-items: center;
      font-size: 0.7rem;
      font-weight: 700;
    }
    .chat {
      flex: 1;
      padding: 12px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      overflow: hidden;
      justify-content: flex-end;
    }
    .bubble {
      max-width: 82%;
      padding: 8px 11px;
      border-radius: 12px;
      font-size: 0.74rem;
      line-height: 1.4;
      animation: pop 0.3s ease;
    }
    .in {
      align-self: flex-start;
      background: #1f2937;
    }
    .out {
      align-self: flex-end;
      background: #065f46;
    }
    .sys {
      align-self: center;
      max-width: 95%;
      text-align: center;
      background: rgba(6, 182, 212, 0.14);
      border: 1px dashed rgba(6, 182, 212, 0.5);
      color: var(--t47-cyan);
      font-family: var(--t47-mono);
      font-size: 0.66rem;
    }
    .typing {
      display: flex;
      gap: 4px;
    }
    .typing i {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #a7f3d0;
      animation: blink 1s infinite;
    }
    .typing i:nth-child(2) {
      animation-delay: 0.2s;
    }
    .typing i:nth-child(3) {
      animation-delay: 0.4s;
    }
    @keyframes pop {
      from {
        opacity: 0;
        transform: translateY(8px);
      }
      to {
        opacity: 1;
        transform: none;
      }
    }
    @keyframes blink {
      0%,
      100% {
        opacity: 0.25;
      }
      50% {
        opacity: 1;
      }
    }
  `,
})
export class PhoneMockupComponent {
  readonly messages = signal<ChatStep[]>([]);
  readonly typing = signal(false);

  private timer: ReturnType<typeof setTimeout> | undefined;
  private index = 0;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
    afterNextRender(() => this.next());
  }

  private next(): void {
    if (this.index >= SCRIPT.length) {
      this.timer = setTimeout(() => {
        this.messages.set([]);
        this.index = 0;
        this.next();
      }, 3500);
      return;
    }
    const step = SCRIPT[this.index];
    if (step.from === 'out') {
      this.typing.set(true);
      this.timer = setTimeout(() => {
        this.typing.set(false);
        this.push(step);
      }, 1300);
    } else {
      this.timer = setTimeout(() => this.push(step), 1100);
    }
  }

  private push(step: ChatStep): void {
    this.messages.update((m) => [...m, step].slice(-5));
    this.index++;
    this.next();
  }
}
