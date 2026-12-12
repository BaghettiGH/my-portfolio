import type { Project } from '../types';

export const projects: Project[] = [
  {
    name: 'Weatherly',
    year: '2024',
    role: 'Mobile app · Lead designer & developer',
    blurb: 'A forecast app that tells you what to wear, not just the temperature.',
    tags: ['React Native', 'Figma'],
    colors: ['#ff7a59', '#ffb36b'],
  },
  {
    name: 'Parcel',
    year: '2023',
    role: 'Web app · Full-stack developer',
    blurb: 'Shipment tracking for small shops. Cut support emails by a third.',
    tags: ['Next.js', 'Postgres', 'Stripe'],
    colors: ['#6c5ce7', '#a29bfe'],
  },
  {
    name: 'Fieldnotes',
    year: '2023',
    role: 'Open source · Maintainer',
    blurb: 'A quiet note-taking tool for researchers, with 1.2k stars and a lot of kind issues.',
    tags: ['TypeScript', 'Open source'],
    colors: ['#00b894', '#55efc4'],
  },
  {
    name: 'Brewline',
    year: '2022',
    role: 'Brand & site · Designer',
    blurb: 'Identity and ordering site for a neighbourhood coffee runner.',
    tags: ['Branding', 'Webflow'],
    colors: ['#e17055', '#fab1a0'],
  },
];