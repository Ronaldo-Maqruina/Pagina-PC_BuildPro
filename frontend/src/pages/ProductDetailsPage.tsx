import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProductStore } from '../store/productStore';
import { Product } from '../types';

const ProductDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const store = useProductStore();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (id) {
      store.fetchProductById(id).then((prod) => {
        setProduct(prod);
      });
    }
  }, [id]);

  if (store.loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          Producto no encontrado
        </h1>
        <button
          onClick={() => navigate('/')}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
        >
          Volver al Catálogo
        </button>
      </div>
    );
  }

  return (
    <div>
      {/* Botón volver */}
      <button
        onClick={() => navigate('/')}
        className="mb-8 text-blue-600 hover:text-blue-800 font-medium"
      >
        ← Volver al Catálogo
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Imagen */}
        <div className="flex items-center justify-center bg-gray-200 rounded-lg p-8 h-96">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-contain"
            />
          ) : (
            <div className="text-gray-500 text-center">
              <p>Sin imagen disponible</p>
            </div>
          )}
        </div>

        {/* Información */}
        <div>
          <div className="mb-6">
            <span className="inline-block bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold mb-4">
              {product.category}
            </span>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {product.name}
            </h1>
            <p className="text-gray-600 text-lg mb-6">{product.description}</p>
          </div>

          {/* Precio */}
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <div className="flex items-baseline gap-4">
              <span className="text-5xl font-bold text-blue-600">
                ${parseFloat(String(product.price)).toFixed(2)}
              </span>
              <span
                className={`text-lg font-medium ${
                  product.available ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {product.available ? 'Disponible' : 'Agotado'}
              </span>
            </div>
          </div>

          {/* Especificaciones */}
          {product.specs && (
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Especificaciones
              </h2>
              <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                {typeof product.specs === 'object' ? (
                  Object.entries(product.specs).map(([key, value]) => (
                    <div key={key} className="flex justify-between">
                      <span className="text-gray-600 capitalize">{key}:</span>
                      <span className="font-semibold text-gray-900">
                        {String(value)}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-600">{product.specs}</p>
                )}
              </div>
            </div>
          )}

          {/* Botón de acción */}
          <button
            disabled={!product.available}
            className={`w-full py-3 rounded-lg font-semibold text-lg transition-colors ${
              product.available
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {product.available ? 'Solicitar Presupuesto' : 'No Disponible'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
