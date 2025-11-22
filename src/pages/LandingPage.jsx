import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Car, Wrench, ShoppingCart, Shield, Clock, TrendingUp } from 'lucide-react';

const LandingPage = () => {
  const features = [
    {
      icon: Car,
      title: 'Gestión de Mantenimiento',
      description: 'Registra el kilometraje y historial de servicios de tus vehículos'
    },
    {
      icon: ShoppingCart,
      title: 'Catálogo Completo',
      description: 'Miles de repuestos organizados por marca, modelo y categoría'
    },
    {
      icon: Shield,
      title: 'Compra Segura',
      description: 'Pagos en línea protegidos y seguimiento de pedidos en tiempo real'
    },
    {
      icon: Clock,
      title: 'Alertas Inteligentes',
      description: 'Notificaciones automáticas de mantenimiento preventivo'
    },
    {
      icon: TrendingUp,
      title: 'Comparación de Precios',
      description: 'Compara repuestos y encuentra las mejores ofertas'
    },
    {
      icon: Wrench,
      title: 'Para Profesionales',
      description: 'Herramientas especiales para talleres y concesionarios'
    }
  ];

  return (
    <>
      <Helmet>
        <title>AutoParts Online - Inicio</title>
        <meta name="description" content="La plataforma líder en repuestos automotrices y gestión de mantenimiento vehicular" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-50">
        <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-2">
                <Car className="h-8 w-8 text-blue-600" />
                <span className="text-xl font-bold text-gray-900">AutoParts Online</span>
              </div>
              <div className="flex items-center space-x-4">
                <Link to="/login">
                  <Button variant="ghost">Iniciar Sesión</Button>
                </Link>
                <Link to="/register">
                  <Button>Registrarse</Button>
                </Link>
              </div>
            </div>
          </div>
        </nav>

        <section className="relative overflow-hidden py-20 lg:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
                  Tu Socio en
                  <span className="text-blue-600"> Repuestos Automotrices</span>
                </h1>
                <p className="text-xl text-gray-600 mb-8">
                  Gestiona el mantenimiento de tus vehículos, encuentra los mejores repuestos y compra en línea de forma segura.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link to="/register">
                    <Button size="lg" className="text-lg px-8">
                      Comenzar Ahora
                    </Button>
                  </Link>
                  <Link to="/catalog">
                    <Button size="lg" variant="outline" className="text-lg px-8">
                      Ver Catálogo
                    </Button>
                  </Link>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative"
              >
                <img alt="Mecánico profesional trabajando en taller moderno" className="rounded-2xl shadow-2xl" src="https://images.unsplash.com/photo-1664870314632-b546ed66f8a7" />
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Todo lo que Necesitas en un Solo Lugar
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Herramientas profesionales para talleres, concesionarios y clientes particulares
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl border border-blue-100 hover:shadow-lg transition-shadow"
                >
                  <div className="bg-blue-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
                ¿Listo para Optimizar tu Negocio?
              </h2>
              <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                Únete a miles de talleres y clientes que confían en AutoParts Online
              </p>
              <Link to="/register">
                <Button size="lg" variant="secondary" className="text-lg px-8">
                  Crear Cuenta Gratis
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        <footer className="bg-gray-900 text-gray-300 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <Car className="h-6 w-6 text-blue-500" />
                  <span className="text-lg font-bold text-white">AutoParts Online</span>
                </div>
                <p className="text-sm">Tu socio confiable en repuestos y mantenimiento automotriz.</p>
              </div>
              <div>
                <h3 className="font-semibold text-white mb-4">Productos</h3>
                <ul className="space-y-2 text-sm">
                  <li>Catálogo de Repuestos</li>
                  <li>Gestión de Mantenimiento</li>
                  <li>Sistema de Pedidos</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-white mb-4">Empresa</h3>
                <ul className="space-y-2 text-sm">
                  <li>Sobre Nosotros</li>
                  <li>Contacto</li>
                  <li>Soporte</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-white mb-4">Legal</h3>
                <ul className="space-y-2 text-sm">
                  <li>Términos y Condiciones</li>
                  <li>Política de Privacidad</li>
                  <li>Política de Devoluciones</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
              <p>&copy; 2025 AutoParts Online. Todos los derechos reservados.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default LandingPage;