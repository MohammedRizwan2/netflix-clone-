import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { AuthProvider } from './context/AuthContext'; // 
import { MyListProvider } from './context/MyListComponet';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AuthProvider>
  <MyListProvider>
    <App />
  </MyListProvider>
</AuthProvider>
  </React.StrictMode>
);