import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/components/ui/use-toast';
import { Car, Plus, Calendar, Wrench, AlertCircle, Trash2 } from 'lucide-react';

const MaintenancePage = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [vehicles, setVehicles] = useState([]);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [isAddVehicleOpen, setIsAddVehicleOpen] = useState(false);
  const [isAddServiceOpen, setIsAddServiceOpen] = useState(false);

  useEffect(() => {
    const savedVehicles = localStorage.getItem(`vehicles_${user?.id}`);
    if (savedVehicles) {
      setVehicles(JSON.parse(savedVehicles));
    }
  }, [user]);

  const saveVehicles = (newVehicles) => {
    localStorage.setItem(`vehicles_${user?.id}`, JSON.stringify(newVehicles));
    setVehicles(newVehicles);
  };

  const addVehicle = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newVehicle = {
      id: Date.now().toString(),
      brand: formData.get('brand'),
      model: formData.get('model'),
      year: formData.get('year'),
      plate: formData.get('plate'),
      mileage: parseInt(formData.get('mileage')),
      services: []
    };
    saveVehicles([...vehicles, newVehicle]);
    setIsAddVehicleOpen(false);
    toast({ title: '¡Vehículo agregado!', description: 'El vehículo ha sido registrado exitosamente' });
  };

  const addService = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newService = {
      id: Date.now().toString(),
      type: formData.get('type'),
      date: formData.get('date'),
      mileage: parseInt(formData.get('mileage')),
      cost: parseFloat(formData.get('cost')),
      notes: formData.get('notes')
    };

    const updatedVehicles = vehicles.map(v =>
      v.id === selectedVehicle.id
        ? { ...v, services: [...v.services, newService] }
        : v
    );
    saveVehicles(updatedVehicles);
    setSelectedVehicle({ ...selectedVehicle, services: [...selectedVehicle.services, newService] });
    setIsAddServiceOpen(false);
    toast({ title: '¡Servicio registrado!', description: 'El mantenimiento ha sido agregado' });
  };

  const deleteVehicle = (vehicleId) => {
    saveVehicles(vehicles.filter(v => v.id !== vehicleId));
    if (selectedVehicle?.id === vehicleId) {
      setSelectedVehicle(null);
    }
    toast({ title: 'Vehículo eliminado', description: 'El vehículo ha sido removido' });
  };

  return (
    <>
      <Helmet>
        <title>Mantenimiento - AutoParts Online</title>
        <meta name="description" content="Gestiona el mantenimiento de tus vehículos" />
      </Helmet>

      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Gestión de Mantenimiento</h1>
          <Dialog open={isAddVehicleOpen} onOpenChange={setIsAddVehicleOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Agregar Vehículo
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Registrar Nuevo Vehículo</DialogTitle>
              </DialogHeader>
              <form onSubmit={addVehicle} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="brand">Marca</Label>
                  <Input id="brand" name="brand" placeholder="Toyota" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="model">Modelo</Label>
                  <Input id="model" name="model" placeholder="Corolla" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="year">Año</Label>
                    <Input id="year" name="year" type="number" placeholder="2020" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="plate">Placa</Label>
                    <Input id="plate" name="plate" placeholder="ABC-123" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="mileage">Kilometraje Actual</Label>
                  <Input id="mileage" name="mileage" type="number" placeholder="50000" required />
                </div>
                <Button type="submit" className="w-full">Registrar Vehículo</Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-4">
            <h2 className="text-lg font-semibold text-gray-900">Mis Vehículos</h2>
            {vehicles.length === 0 ? (
              <div className="bg-white rounded-xl p-8 border border-gray-200 text-center">
                <Car className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No tienes vehículos registrados</p>
              </div>
            ) : (
              vehicles.map((vehicle) => (
                <motion.div
                  key={vehicle.id}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setSelectedVehicle(vehicle)}
                  className={`bg-white rounded-xl p-4 border-2 cursor-pointer transition-all ${
                    selectedVehicle?.id === vehicle.id ? 'border-blue-600' : 'border-gray-200'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="bg-blue-100 p-2 rounded-lg">
                        <Car className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{vehicle.brand} {vehicle.model}</h3>
                        <p className="text-sm text-gray-600">{vehicle.year} • {vehicle.plate}</p>
                        <p className="text-xs text-gray-500 mt-1">{vehicle.mileage.toLocaleString()} km</p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteVehicle(vehicle.id);
                      }}
                    >
                      <Trash2 className="h-4 w-4 text-red-600" />
                    </Button>
                  </div>
                </motion.div>
              ))
            )}
          </div>

          <div className="lg:col-span-2">
            {selectedVehicle ? (
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 border border-gray-200">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">
                        {selectedVehicle.brand} {selectedVehicle.model}
                      </h2>
                      <p className="text-gray-600">{selectedVehicle.year} • {selectedVehicle.plate}</p>
                    </div>
                    <Dialog open={isAddServiceOpen} onOpenChange={setIsAddServiceOpen}>
                      <DialogTrigger asChild>
                        <Button>
                          <Plus className="mr-2 h-4 w-4" />
                          Registrar Servicio
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Registrar Mantenimiento</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={addService} className="space-y-4">
                          <div className="space-y-2">
                            <Label htmlFor="type">Tipo de Servicio</Label>
                            <Input id="type" name="type" placeholder="Cambio de aceite" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="date">Fecha</Label>
                            <Input id="date" name="date" type="date" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="mileage">Kilometraje</Label>
                            <Input id="mileage" name="mileage" type="number" placeholder="50000" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="cost">Costo ($)</Label>
                            <Input id="cost" name="cost" type="number" step="0.01" placeholder="150.00" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="notes">Notas</Label>
                            <Input id="notes" name="notes" placeholder="Detalles adicionales" />
                          </div>
                          <Button type="submit" className="w-full">Registrar</Button>
                        </form>
                      </DialogContent>
                    </Dialog>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600 mb-1">Kilometraje Actual</p>
                      <p className="text-2xl font-bold text-blue-600">{selectedVehicle.mileage.toLocaleString()} km</p>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600 mb-1">Servicios Realizados</p>
                      <p className="text-2xl font-bold text-green-600">{selectedVehicle.services.length}</p>
                    </div>
                  </div>

                  <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 flex items-start space-x-3">
                    <AlertCircle className="h-5 w-5 text-orange-600 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-orange-900">Próximo Mantenimiento</h3>
                      <p className="text-sm text-orange-700">Cambio de aceite recomendado en 2,000 km</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 border border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Historial de Servicios</h3>
                  {selectedVehicle.services.length === 0 ? (
                    <div className="text-center py-8">
                      <Wrench className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600">No hay servicios registrados</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {selectedVehicle.services.map((service) => (
                        <div key={service.id} className="border-l-4 border-blue-600 pl-4 py-2">
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="font-semibold text-gray-900">{service.type}</h4>
                              <div className="flex items-center space-x-4 mt-1 text-sm text-gray-600">
                                <span className="flex items-center">
                                  <Calendar className="h-4 w-4 mr-1" />
                                  {new Date(service.date).toLocaleDateString('es-ES')}
                                </span>
                                <span>{service.mileage.toLocaleString()} km</span>
                              </div>
                              {service.notes && <p className="text-sm text-gray-600 mt-1">{service.notes}</p>}
                            </div>
                            <span className="font-semibold text-blue-600">${service.cost.toFixed(2)}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl p-12 border border-gray-200 text-center">
                <Car className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Selecciona un Vehículo</h3>
                <p className="text-gray-600">Elige un vehículo de la lista para ver su información y historial</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default MaintenancePage;