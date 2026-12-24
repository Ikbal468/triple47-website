import type { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    title: 'Home | Triple47',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'projects',
    title: 'Projects | Triple47',
    loadComponent: () => import('./projects/projects.page').then((m) => m.ProjectsPage),
  },
  {
    path: 'expertise',
    title: 'Expertise | Triple47',
    loadComponent: () => import('./expertise/expertise.page').then((m) => m.ExpertisePage),
  },
  {
    path: 'contact',
    title: 'Contact | Triple47',
    loadComponent: () => import('./contact/contact.page').then((m) => m.ContactPage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: '**',
    redirectTo: 'home',
  },
];
