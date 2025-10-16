import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AppRouter from './router';
import { AuthProvider } from './context/AuthContext';
import { RouteProvider } from './context/RouteContext';

function App() {
  return (
    <Router>
      <AuthProvider>
        <RouteProvider>
          <div className="flex flex-col min-h-screen bg-gray-50">
            <Navbar />
            <main className="flex-grow container mx-auto px-4 py-8">
              <AppRouter />
            </main>
            <Footer />
          </div>
        </RouteProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;