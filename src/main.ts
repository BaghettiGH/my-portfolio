import './style.css'

const app = document.getElementById('app');
if (!app) throw new Error('Missing #app element');

app.textContent = "hello";