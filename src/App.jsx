import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useAuth } from '@/contexts/AuthContext';
import LandingPage from '@/pages/LandingPage';
import LoginPage from '@/pages/LoginPage';
import RegisterPage from '@/pages/RegisterPage';
import DashboardLayout from '@/components/layouts/DashboardLayout';
import Dashboard from '@/pages/Dashboard';
import MaintenancePage from '@/pages/MaintenancePage';
import CatalogPage from '@/pages/CatalogPage';
import CartPage from '@/pages/CartPage';
import OrdersPage from '@/pages/OrdersPage';
import ProfilePage from '@/pages/ProfilePage';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { Toaster } from './components/ui/toaster';

const AppWrapper = () => (
  <AuthProvider>
    <CartProvider>
      <App />
      <Toaster />
    </CartProvider>
  </AuthProvider>
);

function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">Cargando...</div>;
  }

  return (
    <>
      <Helmet>
        <title>AutoParts Online - Repuestos y Mantenimiento Automotriz</title>
        <meta name="description" content="Plataforma integral para talleres mecánicos, concesionarios y clientes. Encuentra repuestos, gestiona mantenimiento y compra en línea." />
      </Helmet>
      
      <Routes>
        <Route path="/" element={!user ? <LandingPage /> : <Navigate to="/dashboard" />} />
        <Route path="/login" element={!user ? <LoginPage /> : <Navigate to="/dashboard" />} />
        <Route path="/register" element={!user ? <RegisterPage /> : <Navigate to="/dashboard" />} />
        
        <Route element={user ? <DashboardLayout /> : <Navigate to="/login" />} >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/maintenance" element={<MaintenancePage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>

        <Route path="*" element={<Navigate to={user ? "/dashboard" : "/"} />} />
      </Routes>
    </>
  );
}

export default AppWrapper;