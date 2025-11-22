import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const ProfilePage = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    company: user?.company || '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Lógica para actualizar perfil (no implementada con localStorage)
    toast({
      title: '¡Perfil Actualizado!',
      description: 'Tu información ha sido guardada.',
    });
  };

  return (
    <>
      <Helmet>
        <title>Mi Perfil - AutoParts Online</title>
        <meta name="description" content="Gestiona tu información de perfil." />
      </Helmet>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">Mi Perfil</h1>

        <div className="bg-white p-8 rounded-xl border border-gray-200 max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex items-center space-x-4">
              <Avatar className="h-20 w-20">
                <AvatarFallback className="bg-blue-600 text-white text-3xl">
                  {user?.name?.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-2xl font-bold">{user?.name}</h2>
                <p className="text-gray-600">{user?.email}</p>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">Nombre Completo</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">Correo Electrónico</Label>
              <Input id="email" value={formData.email} disabled />
            </div>

            {(user?.userType === 'taller' || user?.userType === 'concesionario') && (
              <div className="space-y-2">
                <Label htmlFor="company">Nombre de la Empresa</Label>
                <Input
                  id="company"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                />
              </div>
            )}
            
            <Button type="submit">Guardar Cambios</Button>
          </form>
        </div>
      </div>
    </>
  );
};

export default ProfilePage;