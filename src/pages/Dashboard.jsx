import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Car, ShoppingCart, Package, TrendingUp, AlertCircle, Wrench } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const { itemCount } = useCart();

  const stats = [
    { icon: Car, label: 'Vehículos Registrados', value: '3', color: 'bg-blue-500' },
    { icon: ShoppingCart, label: 'En Carrito', value: itemCount, color: 'bg-green-500' },
    { icon: Package, label: 'Pedidos Activos', value: '2', color: 'bg-purple-500' },
    { icon: TrendingUp, label: 'Ahorrado este Mes', value: '$450', color: 'bg-orange-500' }
  ];

  const recentActivity = [
    { type: 'maintenance', text: 'Mantenimiento programado para Toyota Corolla', date: '2 días' },
    { type: 'order', text: 'Pedido #1234 enviado', date: '3 días' },
    { type: 'alert', text: 'Cambio de aceite próximo en Honda Civic', date: '5 días' }
  ];

  const getUserTypeLabel = () => {
    switch (user?.userType) {
      case 'taller':
        return 'Taller Mecánico';
      case 'concesionario':
        return 'Concesionario';
      default:
        return 'Cliente Particular';
    }
  };

  return (
    <>
      <Helmet>
        <title>Dashboard - AutoParts Online</title>
        <meta name="description" content="Panel de control de AutoParts Online" />
      </Helmet>

      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold text-gray-900">
            ¡Bienvenido, {user?.name}!
          </h1>
          <p className="text-gray-600 mt-1">
            {getUserTypeLabel()} • {new Date().toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="lg:col-span-2 bg-white rounded-xl p-6 border border-gray-200"
          >
            <h2 className="text-xl font-bold text-gray-900 mb-4">Actividad Reciente</h2>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                  <div className={`p-2 rounded-lg ${
                    activity.type === 'maintenance' ? 'bg-blue-100' :
                    activity.type === 'order' ? 'bg-green-100' : 'bg-orange-100'
                  }`}>
                    {activity.type === 'maintenance' ? <Wrench className="h-5 w-5 text-blue-600" /> :
                     activity.type === 'order' ? <Package className="h-5 w-5 text-green-600" /> :
                     <AlertCircle className="h-5 w-5 text-orange-600" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-900 font-medium">{activity.text}</p>
                    <p className="text-sm text-gray-500">Hace {activity.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl p-6 text-white"
          >
            <h2 className="text-xl font-bold mb-4">Acciones Rápidas</h2>
            <div className="space-y-3">
              <Link to="/maintenance">
                <Button variant="secondary" className="w-full justify-start">
                  <Wrench className="mr-2 h-4 w-4" />
                  Registrar Mantenimiento
                </Button>
              </Link>
              <Link to="/catalog">
                <Button variant="secondary" className="w-full justify-start">
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Buscar Repuestos
                </Button>
              </Link>
              <Link to="/orders">
                <Button variant="secondary" className="w-full justify-start">
                  <Package className="mr-2 h-4 w-4" />
                  Ver Pedidos
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;