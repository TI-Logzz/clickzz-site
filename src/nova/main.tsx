import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/plus-jakarta-sans/latin-400.css';
import '@fontsource/plus-jakarta-sans/latin-500.css';
import '@fontsource/plus-jakarta-sans/latin-700.css';
import '@fontsource/plus-jakarta-sans/latin-800.css';
import './nova.css';
import { NovaPage } from './page';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <NovaPage />
  </StrictMode>,
);
