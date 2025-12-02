import React from 'react';

interface Service {
  id: string;
  name: string;
  description: string;
  price?: number;
  duration?: string;
  icon?: string;
  active: boolean;
}

interface ServicesProps {
  services: Service[];
  loading?: boolean;
}

export const Services: React.FC<ServicesProps> = ({ services, loading = false }) => {
  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-300 border-t-blue-600"></div>
      </div>
    );
  }

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-6xl mx-auto">
        {/* Título */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Nuestros Servicios</h2>
          <p className="text-gray-600 text-lg">Servicios profesionales para tu PC</p>
        </div>

        {/* Grid de Servicios */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow overflow-hidden"
            >
              {/* Icono */}
              {service.icon && (
                <div className="text-5xl text-center py-6 bg-gradient-to-br from-blue-50 to-indigo-50">
                  {service.icon}
                </div>
              )}

              {/* Contenido */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.name}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{service.description}</p>

                {/* Precio y Duración */}
                <div className="flex flex-col gap-2 text-sm">
                  {service.price ? (
                    <p className="text-lg font-semibold text-blue-600">
                      ${service.price.toFixed(2)}
                    </p>
                  ) : (
                    <p className="text-gray-500 italic">Presupuesto personalizado</p>
                  )}
                  {service.duration && (
                    <p className="text-gray-500">⏱️ {service.duration}</p>
                  )}
                </div>

                {/* Botón */}
                <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                  Solicitar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
