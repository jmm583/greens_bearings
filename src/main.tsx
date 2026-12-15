import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './styles/global.css';
import App from './App';
createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter basename="/greens_bearings"><App /></BrowserRouter>
  </React.StrictMode>
);