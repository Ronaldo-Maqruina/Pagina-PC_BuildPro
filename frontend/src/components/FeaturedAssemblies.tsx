import React, { useState } from 'react';

interface Assembly {
  id: string;
  name: string;
  description?: string;
  type: string;
  totalPrice: number;
  featured: boolean;
  images?: Array<{ url: string; title: string }>;
}

interface FeaturedAssembliesProps {
  assemblies: Assembly[];
  loading?: boolean;
}

export const FeaturedAssemblies: React.FC<FeaturedAssembliesProps> = ({ assemblies, loading = false }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (loading) {
    return (
      <div className="flex justify-center py-16">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-300 border-t-blue-600"></div>
      </div>
    );
  }

  if (assemblies.length === 0) {
    return (
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-600">No hay builds destacadas aún</p>
        </div>
      </section>
    );
  }

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? assemblies.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === assemblies.length - 1 ? 0 : prev + 1));
  };

  const current = assemblies[currentIndex];
  const typeLabels: Record<string, string> = {
    gaming: '🎮 Gaming',
    work: '💼 Workstation',
    streaming: '📹 Streaming',
    budget: '💰 Budget',
    'high-end': '👑 High-End'
  };

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="max-w-6xl mx-auto">
        {/* Título */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Builds Destacadas</h2>
          <p className="text-gray-600 text-lg">PCs ensambladas profesionalmente</p>
        </div>

        {/* Carrusel */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Imagen */}
          <div className="relative">
            <div className="aspect-video bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg overflow-hidden flex items-center justify-center">
              {current.images && current.images.length > 0 ? (
                <img
                  src={current.images[0].url}
                  alt={current.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"%3E%3Crect fill="%23e5e7eb" width="400" height="300"/%3E%3Ctext x="200" y="150" dominant-baseline="middle" text-anchor="middle" font-size="40" fill="%239ca3af"%3E🖥️%3C/text%3E%3C/svg%3E';
                  }}
                />
              ) : (
                <span className="text-6xl">🖥️</span>
              )}
            </div>

            {/* Controles del carrusel */}
            {assemblies.length > 1 && (
              <>
                <button
                  onClick={handlePrevious}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-shadow"
                >
                  ←
                </button>
                <button
                  onClick={handleNext}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-shadow"
                >
                  →
                </button>
              </>
            )}

            {/* Indicadores */}
            {assemblies.length > 1 && (
              <div className="flex justify-center gap-2 mt-4">
                {assemblies.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      idx === currentIndex ? 'bg-blue-600 w-8' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Información */}
          <div className="space-y-6">
            {/* Tipo */}
            <div>
              <span className="inline-block bg-blue-600 text-white px-4 py-2 rounded-full font-semibold text-sm">
                {typeLabels[current.type] || current.type}
              </span>
            </div>

            {/* Nombre y Descripción */}
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-3">{current.name}</h3>
              {current.description && (
                <p className="text-gray-600 text-lg leading-relaxed">{current.description}</p>
              )}
            </div>

            {/* Precio */}
            <div className="bg-white rounded-lg p-6 border-2 border-blue-200">
              <p className="text-gray-600 mb-2">Precio Total Estimado</p>
              <p className="text-4xl font-bold text-blue-600">
                ${current.totalPrice.toFixed(2)}
              </p>
            </div>

            {/* Botones */}
            <div className="flex gap-4">
              <button className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Ver Componentes
              </button>
              <button className="flex-1 bg-white border-2 border-blue-600 text-blue-600 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                Solicitar Similar
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
