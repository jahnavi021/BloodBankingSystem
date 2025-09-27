import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext.jsx';
import { ToastProvider } from './contexts/ToastContext.jsx';
import { RegisterPage } from './pages/RegisterPage.jsx';
import { LoginPage } from './pages/LoginPage.jsx';
import { DonorDashboard } from './components/DonorDashboard.jsx';
import { BloodBankDashboard } from './components/BloodBankDashboard.jsx';
import Header from './components/Header.jsx';
import './index.css';

const AppRoutes = () => {
  const { user } = useAuth();
  const userRole = user?.user_metadata?.user_type;

  const getDashboard = () => {
    // Note: The 'hospital' user type is currently missing a dedicated dashboard.
    // If a hospital logs in, they will default to 'Loading...' or be redirected.
    switch (userRole) {
      case 'donor':
        return <DonorDashboard />;
      case 'blood_bank':
        return <BloodBankDashboard />;
      default:
        // Fallback for unauthorized/unrecognized roles
        return (
          <div className="flex flex-col items-center justify-center h-full p-8 text-gray-700">
            <h2 className="text-xl font-medium">Dashboard Loading...</h2>
            <p>Your user role is: {userRole || 'undefined'}</p>
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Routes>
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
          {/* Default route: If authenticated, show dashboard; otherwise, redirect to login */}
          <Route path="/" element={user ? getDashboard() : <Navigate to="/login" />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </div>
  );
};

const App = () => (
  <Router>
    <ToastProvider>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </ToastProvider>
  </Router>
);

export default App;
