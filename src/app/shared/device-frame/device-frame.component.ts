import type { ElementRef } from '@angular/core';
import { Component, DestroyRef, afterNextRender, computed, inject, input, signal, viewChild } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import type { SafeResourceUrl } from '@angular/platform-browser';

const VIRTUAL_WIDTH = 1280;
const VIRTUAL_HEIGHT = 800;

@Component({
  selector: 'app-device-frame',
  template: `
    <div class="frame">
      <div class="chrome">
        <span class="dots"><i class="r"></i><i class="y"></i><i class="g"></i></span>
        <span class="address mono">{{ displayUrl() }}</span>
        <button type="button" class="toggle mono" (click)="showPreview.set(!showPreview())">
          {{ showPreview() ? 'Hide preview' : 'Show preview' }}
        </button>
      </div>

      <div #viewport class="viewport">
        @if (showPreview()) {
          <iframe
            [src]="safeUrl()"
            [title]="title() + ' live preview'"
            loading="lazy"
            tabindex="-1"
            sandbox="allow-scripts allow-same-origin allow-forms"
            [style.width.px]="vw"
            [style.height.px]="vh"
            [style.transform]="'scale(' + scale() + ')'"
          ></iframe>
        } @else {
          <div class="placeholder">
            <span class="mono">&lt;/&gt;</span>
            <p>{{ title() }}</p>
            <small>Preview hidden. Use the button below to open the live site.</small>
          </div>
        }
        <a
          class="overlay"
          [href]="url()"
          target="_blank"
          rel="noopener noreferrer"
          [attr.aria-label]="'Open ' + title() + ' in a new tab'"
        ></a>
      </div>
    </div>
    <a class="visit mono" [href]="url()" target="_blank" rel="noopener noreferrer">Visit Live Site ↗</a>
  `,
  styles: `
    :host {
      display: block;
      min-width: 0;
      max-width: 100%;
    }
    .frame {
      border: 1px solid var(--t47-border);
      border-radius: 12px;
      overflow: hidden;
      background: #0d1320;
      max-width: 100%;
    }
    .chrome {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 12px;
      background: #111827;
      border-bottom: 1px solid var(--t47-border);
    }
    .dots {
      display: flex;
      gap: 6px;
    }
    .dots i {
      width: 11px;
      height: 11px;
      border-radius: 50%;
      display: block;
    }
    .r {
      background: #ff5f57;
    }
    .y {
      background: #febc2e;
    }
    .g {
      background: #28c840;
    }
    .address {
      flex: 1;
      min-width: 0;
      font-size: 0.74rem;
      color: var(--t47-muted);
      background: rgba(255, 255, 255, 0.05);
      border-radius: 6px;
      padding: 5px 10px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .toggle {
      background: none;
      border: 1px solid var(--t47-border);
      color: var(--t47-muted);
      font-size: 0.68rem;
      border-radius: 6px;
      padding: 4px 8px;
      cursor: pointer;
    }
    .toggle:hover {
      color: var(--t47-emerald);
      border-color: var(--t47-emerald);
    }
    .viewport {
      position: relative;
      width: 100%;
      aspect-ratio: 16 / 10;
      overflow: hidden;
      background: #0b101b;
    }
    iframe {
      position: absolute;
      top: 0;
      left: 0;
      border: 0;
      transform-origin: top left;
      pointer-events: none;
      background: #fff;
    }
    .overlay {
      position: absolute;
      inset: 0;
      z-index: 2;
      cursor: pointer;
    }
    .placeholder {
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      color: var(--t47-muted);
      padding: 16px;
    }
    .placeholder span {
      font-size: 2.4rem;
      color: var(--t47-emerald);
    }
    .placeholder p {
      color: var(--t47-text);
      font-weight: 700;
      margin: 8px 0 4px;
    }
    .visit {
      display: inline-block;
      margin-top: 14px;
      color: var(--t47-emerald);
      font-weight: 700;
      font-size: 0.85rem;
      text-decoration: none;
      border: 1px solid rgba(16, 185, 129, 0.5);
      border-radius: 8px;
      padding: 8px 14px;
      transition: background 0.2s;
    }
    .visit:hover {
      background: rgba(16, 185, 129, 0.12);
    }
  `,
})
export class DeviceFrameComponent {
  readonly url = input.required<string>();
  readonly title = input.required<string>();

  readonly vw = VIRTUAL_WIDTH;
  readonly vh = VIRTUAL_HEIGHT;
  readonly showPreview = signal(true);
  readonly scale = signal(0.3);

  private readonly sanitizer = inject(DomSanitizer);
  private readonly viewport = viewChild.required<ElementRef<HTMLElement>>('viewport');

  readonly safeUrl = computed<SafeResourceUrl>(() => this.sanitizer.bypassSecurityTrustResourceUrl(this.url()));
  readonly displayUrl = computed(() => this.url().replace(/^https?:\/\//, ''));

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const el = this.viewport().nativeElement;
      const update = () => this.scale.set(el.clientWidth / VIRTUAL_WIDTH);
      update();
      if (typeof ResizeObserver !== 'undefined') {
        const ro = new ResizeObserver(update);
        ro.observe(el);
        destroyRef.onDestroy(() => ro.disconnect());
      }
    });
  }
}
