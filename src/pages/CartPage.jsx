import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingCart, CreditCard } from 'lucide-react';

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleCheckout = () => {
    // Aquí iría la lógica de pago
    toast({
      title: '¡Pedido Realizado!',
      description: 'Tu pedido ha sido procesado exitosamente.',
    });
    clearCart();
    navigate('/orders');
  };
  
  return (
    <>
      <Helmet>
        <title>Carrito de Compras - AutoParts Online</title>
        <meta name="description" content="Revisa y finaliza tu compra." />
      </Helmet>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">Carrito de Compras</h1>
        
        {cartItems.length === 0 ? (
          <div className="text-center bg-white p-12 rounded-xl border border-gray-200">
            <ShoppingCart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold">Tu carrito está vacío</h2>
            <p className="text-gray-600 mb-6">Parece que no has añadido nada. ¡Explora nuestro catálogo!</p>
            <Link to="/catalog">
              <Button>Ir al Catálogo</Button>
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-200 space-y-4">
              {cartItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="flex items-center gap-4 p-4 border-b last:border-b-0"
                >
                  <img src={`${item.image}&w=100&h=100&fit=crop`} alt={item.name} className="w-20 h-20 rounded-lg object-cover" />
                  <div className="flex-grow">
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-sm text-gray-600">{item.brand}</p>
                    <p className="text-lg font-bold text-blue-600 mt-1">${item.price.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button size="icon" variant="outline" onClick={() => updateQuantity(item.id, item.quantity - 1)} disabled={item.quantity <= 1}>
                      <Minus className="h-4 w-4" />
                    </Button>
                    <Input type="number" value={item.quantity} readOnly className="w-14 text-center" />
                    <Button size="icon" variant="outline" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  <Button size="icon" variant="ghost" onClick={() => removeFromCart(item.id)}>
                    <Trash2 className="h-5 w-5 text-red-500" />
                  </Button>
                </motion.div>
              ))}
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-xl border border-gray-200 space-y-4">
                <h2 className="text-xl font-semibold">Resumen del Pedido</h2>
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${getCartTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Envío</span>
                  <span>$10.00</span>
                </div>
                <div className="border-t pt-4 flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>${(getCartTotal() + 10).toFixed(2)}</span>
                </div>
                <Button className="w-full" size="lg" onClick={handleCheckout}>
                  <CreditCard className="mr-2 h-5 w-5" />
                  Proceder al Pago
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default CartPage;