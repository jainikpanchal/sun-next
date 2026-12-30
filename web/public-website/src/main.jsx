import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../../shared-ui/styles/global.css';
import '../../shared-ui/styles/components.css';
import { App } from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
