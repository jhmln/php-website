import { createRoot } from 'react-dom/client';

const app = document.getElementById('app');

if (app) {
    const root = createRoot(document.getElementById('app'));
    root.render(<h1>Hello, world</h1>);
}