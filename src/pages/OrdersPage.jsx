import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useAuth } from '@/contexts/AuthContext';
import { Badge } from '@/components/ui/badge';
import { Package } from 'lucide-react';

const OrdersPage = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    // Simulación de carga de pedidos
    const dummyOrders = [
      { id: '#1234', date: '2025-11-08', total: 155.49, status: 'enviado', items: 3 },
      { id: '#1233', date: '2025-11-05', total: 89.99, status: 'entregado', items: 1 },
      { id: '#1232', date: '2025-11-02', total: 219.75, status: 'entregado', items: 2 },
    ];
    setOrders(dummyOrders);
  }, [user]);

  const getStatusVariant = (status) => {
    switch (status) {
      case 'enviado': return 'default';
      case 'entregado': return 'secondary';
      case 'cancelado': return 'destructive';
      default: return 'outline';
    }
  };

  return (
    <>
      <Helmet>
        <title>Mis Pedidos - AutoParts Online</title>
        <meta name="description" content="Historial de tus pedidos." />
      </Helmet>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">Mis Pedidos</h1>

        {orders.length === 0 ? (
          <div className="text-center bg-white p-12 rounded-xl border border-gray-200">
            <Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold">No has realizado pedidos</h2>
            <p className="text-gray-600">Cuando hagas tu primera compra, aparecerá aquí.</p>
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-gray-200">
            <div className="divide-y divide-gray-200">
              {orders.map((order) => (
                <div key={order.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                    <div>
                      <h3 className="font-semibold text-blue-600">{order.id}</h3>
                      <p className="text-sm text-gray-600">
                        {new Date(order.date).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}
                      </p>
                      <p className="text-sm text-gray-600">{order.items} artículo(s)</p>
                    </div>
                    <div className="flex items-center gap-4 mt-4 sm:mt-0">
                      <p className="font-bold text-lg">${order.total.toFixed(2)}</p>
                      <Badge variant={getStatusVariant(order.status)}>{order.status}</Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default OrdersPage;