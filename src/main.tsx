import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import {
  applyDocumentMeta,
  applyThemeVariables,
  cfg,
  injectGoogleFonts,
  readStoredMode,
  resolveMode,
} from './lib/portfolio';

/* Applied synchronously, before React paints — no flash, no extra loader. */
applyThemeVariables(
  resolveMode(readStoredMode() ?? (cfg.theme.respectSystemPreference ? 'system' : cfg.theme.defaultMode)),
);
injectGoogleFonts();
applyDocumentMeta();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
