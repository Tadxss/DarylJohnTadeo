import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import Portfolio from './components/Portfolio.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <Portfolio />
    </ErrorBoundary>
  </StrictMode>
);
