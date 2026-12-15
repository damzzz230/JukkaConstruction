/**
 * main.jsx
 * Entry point: loads the global styles and mounts <App /> into #root.
 * Used in: index.html
 */
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
