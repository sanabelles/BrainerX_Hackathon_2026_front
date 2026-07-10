import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { LanguageProvider } from './context/LanguageContext';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { AdminAuthProvider } from './context/AdminAuthContext';
import { NotificationProvider } from './context/NotificationContext';
import AppGate from './components/AppGate';
import './styles/theme.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <AppGate>
          <NotificationProvider>
            <AuthProvider>
              <AdminAuthProvider>
                <CartProvider>
                  <App />
                </CartProvider>
              </AdminAuthProvider>
            </AuthProvider>
          </NotificationProvider>
        </AppGate>
      </LanguageProvider>
    </BrowserRouter>
  </React.StrictMode>
);
