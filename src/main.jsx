import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { I18nProvider } from './i18n';
import { CmsProvider } from './cms/store';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <CmsProvider>
      <I18nProvider>
        <App />
      </I18nProvider>
    </CmsProvider>
  </React.StrictMode>
);
