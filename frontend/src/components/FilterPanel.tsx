import React, { useState, useEffect } from 'react';

interface FilterPanelProps {
  categories: string[];
  onFilterChange: (filters: {
    category?: string;
    priceMin?: number;
    priceMax?: number;
    search?: string;
  }) => void;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({
  categories,
  onFilterChange,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [priceMin, setPriceMin] = useState<number>(0);
  const [priceMax, setPriceMax] = useState<number>(10000);
  const [searchTerm, setSearchTerm] = useState<string>('');

  useEffect(() => {
    onFilterChange({
      category: selectedCategory || undefined,
      priceMin: priceMin || undefined,
      priceMax: priceMax || undefined,
      search: searchTerm || undefined,
    });
  }, [selectedCategory, priceMin, priceMax, searchTerm]);

  const handleReset = () => {
    setSelectedCategory('');
    setPriceMin(0);
    setPriceMax(10000);
    setSearchTerm('');
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Filtros</h2>

      {/* Búsqueda */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Buscar
        </label>
        <input
          type="text"
          placeholder="Nombre del producto..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
      </div>

      {/* Categoría */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Categoría
        </label>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
        >
          <option value="">Todas</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Rango de precio */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Rango de Precio
        </label>
        <div className="space-y-2">
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="Mín"
              value={priceMin}
              onChange={(e) => setPriceMin(Number(e.target.value))}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            <input
              type="number"
              placeholder="Máx"
              value={priceMax}
              onChange={(e) => setPriceMax(Number(e.target.value))}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
          <p className="text-sm text-gray-600">
            ${priceMin} - ${priceMax}
          </p>
        </div>
      </div>

      {/* Botón reset */}
      <button
        onClick={handleReset}
        className="w-full py-2 bg-gray-200 text-gray-800 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
      >
        Limpiar Filtros
      </button>
    </div>
  );
};
