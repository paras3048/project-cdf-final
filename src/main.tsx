import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

const root = document.getElementById('root')!;
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

/* Pages are prerendered at build time: attach to that HTML instead of
   re-drawing it. The preview build and dev server start empty. */
if (root.hasChildNodes() && import.meta.env.VITE_PREVIEW !== '1') {
  ReactDOM.hydrateRoot(root, app);
} else {
  ReactDOM.createRoot(root).render(app);
}
