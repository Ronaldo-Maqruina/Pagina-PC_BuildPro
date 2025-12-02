import React from 'react';

interface ProductCardProps {
  id: string;
  name: string;
  price: string | number;
  category: string;
  imageUrl?: string | null;
  available: boolean;
  onSelect: (id: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  id,
  name,
  price,
  category,
  imageUrl,
  available,
  onSelect,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      {/* Imagen */}
      <div className="relative h-48 bg-gray-200 overflow-hidden">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-300">
            <span className="text-gray-500">Sin imagen</span>
          </div>
        )}
        <div className="absolute top-2 right-2 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
          {category}
        </div>
      </div>

      {/* Contenido */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 line-clamp-2 mb-2">
          {name}
        </h3>

        <div className="flex justify-between items-center mb-4">
          <span className="text-2xl font-bold text-blue-600">
            ${parseFloat(String(price)).toFixed(2)}
          </span>
          {available ? (
            <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm font-medium">
              Disponible
            </span>
          ) : (
            <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-sm font-medium">
              Agotado
            </span>
          )}
        </div>

        {/* Botón */}
        <button
          onClick={() => onSelect(id)}
          disabled={!available}
          className={`w-full py-2 rounded-lg font-semibold transition-colors ${
            available
              ? 'bg-blue-600 text-white hover:bg-blue-700'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {available ? 'Ver Detalles' : 'No Disponible'}
        </button>
      </div>
    </div>
  );
};
