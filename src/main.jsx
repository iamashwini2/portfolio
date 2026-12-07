
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import PortfolioRouter from './components/PortfolioRouter.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PortfolioRouter>
      <App />
    </PortfolioRouter>
  </StrictMode>
);
