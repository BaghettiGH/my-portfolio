import './styles/base.css';
import { profile } from './data/profile';
import { h, svg } from './lib/dom';
import { projects } from './data/projects';
import { icons } from './lib/icons';

const app = document.getElementById('app');
if (!app) throw new Error('Missing #app element');

const placeholder = h('div', {
  style:
    'position:absolute;inset:0;border-radius:22px;background:var(--surface);box-shadow:0 6px 24px rgba(0,0,0,.14);display:grid;place-items:center;color:var(--muted)',
  text: `${profile.name}’s card goes here`,
});

const passButton = h('button', { class: 'btn', type: 'button', 'aria-label': 'Pass'}, svg(icons.close));
const likeButton = h('button', { class: 'btn', type: 'button', 'aria-label': 'Like'}, svg(icons.heart));
app.append(
  h('header', {}, h('span', { class: 'logo', text: profile.name})),
  h('div', { class: 'deck'}, placeholder),
  h('div', { class: 'actions'}, passButton, likeButton),
)