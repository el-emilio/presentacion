import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    const obtenerUsuarios = async () => {
      const respuesta = await axios.get('https://jsonplaceholder.typicode.com/users');
      setUsuarios(respuesta.data);
    };

    obtenerUsuarios();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            {import.meta.env.VITE_NOMBRE}
          </h1>
          <p className="text-xl text-gray-600">
            Usuario: <span className="font-semibold text-indigo-600">{import.meta.env.VITE_USUARIO}</span>
          </p>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Usuarios</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {usuarios.map(usuario => (
              <div 
                key={usuario.id}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-200 hover:border-indigo-300"
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {usuario.name.charAt(0)}
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-800">{usuario.name}</h3>
                    <p className="text-sm text-gray-500">@{usuario.username}</p>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center text-gray-600">
                    <span className="text-indigo-500 mr-2">✉️</span>
                    <p className="text-sm break-all">{usuario.email}</p>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <span className="text-indigo-500 mr-2">📱</span>
                    <p className="text-sm">{usuario.phone}</p>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <span className="text-indigo-500 mr-2">🌐</span>
                    <p className="text-sm break-all">{usuario.website}</p>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-xs text-gray-500">
                    <span className="font-medium">Ciudad:</span> {usuario.address.city}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <p className="text-gray-500 text-sm">
            Mostrando {usuarios.length} usuarios
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;