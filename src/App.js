import React from 'react';
import { AppProvider } from './context/AppContext';
import { Toaster } from 'react-hot-toast';
import ThemeProvider from './components/common/ThemeProvider';
import Header from './components/layout/Header';
import MainContent from './components/layout/MainContent';
import './styles/App.css';

function App() {
  return (
    <AppProvider>
      <ThemeProvider>
        <div className="app">
          <Header />
          <MainContent />
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: {
                background: '#fff',
                color: '#374151',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                borderRadius: '12px',
                border: '1px solid #e5e7eb'
              }
            }}
          />
        </div>
      </ThemeProvider>
    </AppProvider>
  );
}

export default App;
