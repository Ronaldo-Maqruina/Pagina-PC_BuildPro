import React, { useState } from 'react';

interface PortfolioImage {
  id: string;
  url: string;
  title?: string;
  description?: string;
  order: number;
}

interface PortfolioGalleryProps {
  images: PortfolioImage[];
  assemblyName: string;
  loading?: boolean;
}

export const PortfolioGallery: React.FC<PortfolioGalleryProps> = ({
  images,
  assemblyName,
  loading = false,
}) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  if (loading) {
    return (
      <div className="flex justify-center py-16">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-300 border-t-green-600"></div>
      </div>
    );
  }

  if (images.length === 0) {
    return (
      <div className="bg-gray-50 rounded-lg p-8 text-center">
        <p className="text-gray-600">No hay fotos disponibles para este build</p>
      </div>
    );
  }

  const sortedImages = [...images].sort((a, b) => a.order - b.order);
  const current = sortedImages[selectedIndex];

  const handlePrevious = () => {
    setSelectedIndex((prev) => (prev === 0 ? sortedImages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev === sortedImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Título */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Galería: {assemblyName}</h3>
          <p className="text-gray-600">Evidencia de nuestro trabajo profesional</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Imagen Principal */}
          <div className="lg:col-span-2">
            <div
              className="relative aspect-video bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg overflow-hidden cursor-pointer group"
              onClick={() => setIsLightboxOpen(true)}
            >
              <img
                src={current.url}
                alt={current.title || 'Portfolio image'}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"%3E%3Crect fill="%23e5e7eb" width="400" height="300"/%3E%3Ctext x="200" y="150" dominant-baseline="middle" text-anchor="middle" font-size="40" fill="%239ca3af"%3E📷%3C/text%3E%3C/svg%3E';
                }}
              />

              {/* Overlay de Zoom */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM13 13H7" />
                  </svg>
                </span>
              </div>

              {/* Controles */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrevious();
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-3 shadow-lg transition-all"
              >
                ←
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-3 shadow-lg transition-all"
              >
                →
              </button>

              {/* Contador */}
              <div className="absolute bottom-4 right-4 bg-black/60 text-white px-3 py-2 rounded-full text-sm font-semibold">
                {selectedIndex + 1} / {sortedImages.length}
              </div>
            </div>

            {/* Información de la imagen */}
            {current.title && (
              <div className="mt-4">
                <p className="font-semibold text-gray-900">{current.title}</p>
                {current.description && (
                  <p className="text-gray-600 text-sm mt-1">{current.description}</p>
                )}
              </div>
            )}
          </div>

          {/* Thumbnails */}
          <div className="space-y-3">
            <div className="text-sm font-semibold text-gray-700 px-2">Galería</div>
            <div className="space-y-2 overflow-y-auto max-h-96">
              {sortedImages.map((image, idx) => (
                <button
                  key={image.id}
                  onClick={() => setSelectedIndex(idx)}
                  className={`w-full aspect-video rounded-lg overflow-hidden border-2 transition-all hover:shadow-lg ${
                    idx === selectedIndex
                      ? 'border-green-500 shadow-lg'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <img
                    src={image.url}
                    alt={image.title || `Image ${idx + 1}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Crect fill="%23e5e7eb" width="100" height="100"/%3E%3C/svg%3E';
                    }}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Lightbox Modal */}
        {isLightboxOpen && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
            <div className="max-w-4xl w-full">
              <img
                src={current.url}
                alt={current.title || 'Portfolio image'}
                className="w-full h-auto max-h-[80vh] object-contain"
              />
              <button
                onClick={() => setIsLightboxOpen(false)}
                className="absolute top-4 right-4 text-white hover:bg-white/20 rounded-full p-2 transition-colors"
              >
                ✕
              </button>
              <button
                onClick={handlePrevious}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 rounded-full p-3 transition-colors"
              >
                ←
              </button>
              <button
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 rounded-full p-3 transition-colors"
              >
                →
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
