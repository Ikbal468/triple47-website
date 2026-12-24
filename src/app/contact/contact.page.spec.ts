import { PROJECTS } from '../projects/projects.data';

import { buildWhatsAppUrl } from './contact.page';

describe('contact helpers', () => {
  it('builds an encoded wa.me url', () => {
    const url = buildWhatsAppUrl({
      projectType: 'Web Application',
      timeline: '2 - 4 Weeks',
      name: 'Ali',
      brief: 'Need a dashboard & API',
    });
    expect(url.startsWith('https://wa.me/601125486248?text=')).toBe(true);
    expect(url).toContain(encodeURIComponent('Name: Ali'));
    expect(url).toContain('%26');
  });

  it('defines the four projects', () => {
    expect(PROJECTS.map((p) => p.id)).toEqual(['qconnect', 'ayam-gepuk', 'projectx25', 'whatsapp-bot']);
  });
});
