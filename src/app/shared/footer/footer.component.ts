import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  template: `
    <footer class="footer">
      <div class="container inner">
        <div>
          <div class="logo mono"><span class="tag">&lt;/&gt;</span> Triple47</div>
          <p>Custom Software &amp; Automation Hub.</p>
        </div>
        <nav aria-label="Footer navigation">
          <a routerLink="/home">Home</a>
          <a routerLink="/projects">Projects</a>
          <a routerLink="/expertise">Expertise</a>
          <a routerLink="/contact">Contact</a>
          <a href="https://wa.me/601125486248" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
        </nav>
      </div>
      <div class="container copy">© {{ year }} Triple47. All rights reserved.</div>
    </footer>
  `,
  styles: `
    .footer {
      border-top: 1px solid var(--t47-border);
      padding: 40px 0 24px;
      margin-top: 40px;
    }
    .inner {
      display: flex;
      justify-content: space-between;
      gap: 24px;
      flex-wrap: wrap;
    }
    .logo {
      font-weight: 700;
      font-size: 1.1rem;
    }
    .tag {
      color: var(--t47-emerald);
    }
    p {
      color: var(--t47-muted);
      margin: 6px 0 0;
    }
    nav {
      display: flex;
      gap: 20px;
      flex-wrap: wrap;
      align-items: flex-start;
    }
    nav a {
      color: var(--t47-muted);
      text-decoration: none;
      font-weight: 500;
    }
    nav a:hover {
      color: var(--t47-emerald);
    }
    .copy {
      color: var(--t47-muted);
      font-size: 0.82rem;
      margin-top: 28px;
    }
  `,
})
export class FooterComponent {
  readonly year = new Date().getFullYear();
}
