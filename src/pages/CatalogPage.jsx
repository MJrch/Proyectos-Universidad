import React, { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import { ShoppingCart, Search, Filter } from 'lucide-react';
import { Slider } from '@/components/ui/slider';

const dummyProducts = [
  { id: 1, name: 'Filtro de Aceite', brand: 'Bosch', price: 15.50, category: 'Filtros', rating: 4.5, image: 'https://images.unsplash.com/photo-1627752607993-144f808c1a65' },
  { id: 2, name: 'Pastillas de Freno', brand: 'Brembo', price: 55.00, category: 'Frenos', rating: 4.8, image: 'https://images.unsplash.com/photo-1607504381049-83c16265778a' },
  { id: 3, name: 'Bujía de Iridio', brand: 'NGK', price: 9.75, category: 'Motor', rating: 4.7, image: 'https://images.unsplash.com/photo-1611082604113-1c9f4523b9d0' },
  { id: 4, name: 'Amortiguador Delantero', brand: 'Monroe', price: 89.99, category: 'Suspensión', rating: 4.6, image: 'https://images.unsplash.com/photo-1605001083981-d7a9b0c7c695' },
  { id: 5, name: 'Kit de Embrague', brand: 'LuK', price: 210.00, category: 'Transmisión', rating: 4.9, image: 'https://images.unsplash.com/photo-1629895246410-8913b7f2f183' },
  { id: 6, name: 'Bomba de Agua', brand: 'Gates', price: 72.30, category: 'Motor', rating: 4.5, image: 'https://images.unsplash.com/photo-1631749897899-739b8c0b7933' },
];

const CatalogPage = () => {
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 300]);
  const [sortBy, setSortBy] = useState('relevance');

  const filteredProducts = useMemo(() => {
    return dummyProducts
      .filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
      .filter(p => category === 'all' || p.category === category)
      .filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])
      .sort((a, b) => {
        if (sortBy === 'price_asc') return a.price - b.price;
        if (sortBy === 'price_desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return 0; // relevance
      });
  }, [searchTerm, category, priceRange, sortBy]);

  const handleAddToCart = (product) => {
    addToCart(product);
    toast({
      title: '¡Agregado al carrito!',
      description: `${product.name} ha sido añadido a tu carrito.`,
    });
  };

  const categories = ['all', ...new Set(dummyProducts.map(p => p.category))];

  return (
    <>
      <Helmet>
        <title>Catálogo - AutoParts Online</title>
        <meta name="description" content="Explora nuestro catálogo de repuestos" />
      </Helmet>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">Catálogo de Repuestos</h1>
        
        <div className="grid lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1 bg-white p-6 rounded-xl border border-gray-200 h-fit">
            <h2 className="text-lg font-semibold mb-4 flex items-center"><Filter className="w-5 h-5 mr-2"/>Filtros</h2>
            <div className="space-y-6">
              <div>
                <label className="text-sm font-medium">Categoría</label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {categories.map(cat => <SelectItem key={cat} value={cat}>{cat === 'all' ? 'Todas' : cat}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium">Rango de Precio</label>
                <Slider defaultValue={[0, 300]} max={300} step={10} onValueChange={setPriceRange} />
                <div className="flex justify-between text-sm text-gray-600 mt-2">
                  <span>${priceRange[0]}</span>
                  <span>${priceRange[1]}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-grow">
                <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <Input placeholder="Buscar por nombre..." className="pl-10" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
              </div>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full md:w-[180px]"><SelectValue placeholder="Ordenar por..." /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="relevance">Relevancia</SelectItem>
                  <SelectItem value="price_asc">Precio: Bajo a Alto</SelectItem>
                  <SelectItem value="price_desc">Precio: Alto a Bajo</SelectItem>
                  <SelectItem value="rating">Mejor Valorados</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="bg-white rounded-xl border border-gray-200 overflow-hidden flex flex-col"
                >
                  <img src={`${product.image}&w=400&h=300&fit=crop`} alt={product.name} className="w-full h-40 object-cover" />
                  <div className="p-4 flex flex-col flex-grow">
                    <h3 className="font-semibold text-gray-900">{product.name}</h3>
                    <p className="text-sm text-gray-600">{product.brand}</p>
                    <div className="flex-grow" />
                    <div className="flex justify-between items-center mt-4">
                      <p className="font-bold text-lg text-blue-600">${product.price.toFixed(2)}</p>
                      <Button size="sm" onClick={() => handleAddToCart(product)}>
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Añadir
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            {filteredProducts.length === 0 && <p className="text-center text-gray-600 py-10">No se encontraron productos.</p>}
          </div>
        </div>
      </div>
    </>
  );
};

export default CatalogPage;