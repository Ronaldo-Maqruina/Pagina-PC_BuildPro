import React, { useEffect, useState } from 'react';
import { ProductCard, FilterPanel, Pagination } from '../components';
import { useProductStore } from '../store/productStore';
import { ProductFilters } from '../types';

const CatalogPage: React.FC = () => {
  const store = useProductStore();
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<ProductFilters>({});

  useEffect(() => {
    store.fetchProducts({ ...filters, page: currentPage, limit: 12 });
  }, [filters, currentPage]);

  useEffect(() => {
    store.fetchCategories();
  }, []);

  const handleFilterChange = (newFilters: ProductFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  const handleProductSelect = (id: string) => {
    window.location.href = `/product/${id}`;
  };

  const totalPages = store.pagination
    ? Math.ceil(store.pagination.total / store.pagination.limit)
    : 1;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      {/* Filtros - Sidebar */}
      <aside className="lg:col-span-1">
        <FilterPanel
          categories={store.categories}
          onFilterChange={handleFilterChange}
        />
      </aside>

      {/* Productos - Contenido principal */}
      <section className="lg:col-span-3">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Catálogo de Productos
          </h1>
          <p className="text-gray-600">
            {store.pagination?.total || 0} productos disponibles
          </p>
        </div>

        {/* Estado de carga/error */}
        {store.loading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <span className="ml-4 text-gray-600">Cargando productos...</span>
          </div>
        )}

        {store.error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-800">
              Error al cargar productos: {store.error}
            </p>
          </div>
        )}

        {/* Grid de productos */}
        {!store.loading && store.products.length > 0 && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {store.products.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  category={product.category}
                  imageUrl={product.imageUrl}
                  available={product.available}
                  onSelect={handleProductSelect}
                />
              ))}
            </div>

            {/* Paginación */}
            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            )}
          </>
        )}

        {/* Sin productos */}
        {!store.loading && store.products.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg mb-4">
              No se encontraron productos con los filtros seleccionados
            </p>
            <button
              onClick={() => {
                setFilters({});
                setCurrentPage(1);
              }}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Limpiar Filtros
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

export default CatalogPage;
