import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProductStore } from '../store/productStore';
import { Product } from '../types';
import { LoginPage } from './LoginPage';

// Categorías predefinidas
const CATEGORIES = [
  'Procesadores',
  'Tarjetas Gráficas',
  'Memorias RAM',
  'Almacenamiento SSD',
  'Almacenamiento HDD',
  'Motherboards',
  'Fuentes de Poder',
  'Refrigeración',
  'Gabinetes',
  'Monitores',
  'Periféricos',
  'Cables y Accesorios',
];

// Tiendas disponibles
const STORES = [
  { id: 'amazon', name: 'Amazon', logo: '🛒', color: 'from-yellow-400 to-orange-500' },
  { id: 'aliexpress', name: 'AliExpress', logo: '🌐', color: 'from-red-500 to-orange-500' },
  { id: 'local', name: 'Tienda Local', logo: '🏪', color: 'from-green-500 to-blue-500' },
  { id: 'mercadolibre', name: 'Mercado Libre', logo: '🎯', color: 'from-yellow-500 to-orange-600' },
  { id: 'otro', name: 'Otra Tienda', logo: '🔗', color: 'from-purple-500 to-pink-500' },
];

const AdminPanel: React.FC = () => {
  const navigate = useNavigate();
  const store = useProductStore();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryToCreate, setCategoryToCreate] = useState('');
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [categories, setCategories] = useState<string[]>(CATEGORIES);

  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    price: 0,  // Será el precio base o mínimo
    category: '',
    description: '',
    imageUrl: '',
    specs: { store: '', storeLink: '', storeName: '' },
    available: true,
  });

  const [imagePreview, setImagePreview] = useState('');
  const [uploadMethod, setUploadMethod] = useState<'url' | 'upload'>('upload');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 0 });  // Para rangos de precio

  // Verificar si está autenticado al cargar
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    console.log('🔐 Token encontrado:', token ? 'Sí' : 'No');
    if (token && token === 'admin-token-secret-key-123') {
      setIsAuthenticated(true);
      store.fetchProducts({ limit: 100 });
      const savedCategories = localStorage.getItem('productCategories');
      if (savedCategories) {
        setCategories(JSON.parse(savedCategories));
      }
    } else {
      setIsAuthenticated(false);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setIsAuthenticated(false);
    navigate('/');
  };

  // Si no está autenticado, mostrar formulario de login
  if (!isAuthenticated) {
    return <LoginPage onLoginSuccess={() => setIsAuthenticated(true)} />;
  }

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target as any;
    
    if (name === 'store' || name === 'storeLink') {
      setFormData({
        ...formData,
        specs: {
          ...formData.specs,
          [name]: value,
        } as any,
      });
    } else {
      setFormData({
        ...formData,
        [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
      });
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const url = e.target.value;
    setFormData({ ...formData, imageUrl: url });
    setImagePreview(url);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validar que sea una imagen
      if (!file.type.startsWith('image/')) {
        alert('Por favor selecciona un archivo de imagen válido');
        return;
      }

      // Convertir archivo a Base64 para preview y almacenamiento
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setImagePreview(base64String);
        setFormData({ ...formData, imageUrl: base64String });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddCategory = () => {
    if (categoryToCreate.trim() && !categories.includes(categoryToCreate)) {
      const newCategories = [...categories, categoryToCreate];
      setCategories(newCategories);
      localStorage.setItem('productCategories', JSON.stringify(newCategories));
      setCategoryToCreate('');
      setShowCategoryForm(false);
    }
  };

  const handleDeleteCategory = (cat: string) => {
    const newCategories = categories.filter(c => c !== cat);
    setCategories(newCategories);
    localStorage.setItem('productCategories', JSON.stringify(newCategories));
    if (formData.category === cat) {
      setFormData({ ...formData, category: '' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (editingId) {
      await store.updateProduct(editingId, formData);
    } else {
      await store.createProduct(formData as Product);
    }

    resetForm();
    store.fetchProducts({ limit: 100 });
  };

  const resetForm = () => {
    setFormData({
      name: '',
      price: 0,
      category: '',
      description: '',
      imageUrl: '',
      specs: { store: '', storeLink: '' },
      available: true,
    });
    setImagePreview('');
    setEditingId(null);
    setShowForm(false);
    setUploadMethod('upload');
  };

  const handleEdit = (product: Product) => {
    setFormData(product);
    setImagePreview(product.imageUrl || '');
    setEditingId(product.id);
    setShowForm(true);
    setUploadMethod('upload');
    window.scrollTo(0, 0);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('¿Eliminar este producto? Esta acción no se puede deshacer.')) {
      await store.deleteProduct(id);
      store.fetchProducts({ limit: 100 });
    }
  };

  // Filtrar productos
  const filteredProducts = store.products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Estadísticas
  const stats = {
    total: store.products.length,
    available: store.products.filter(p => p.available).length,
    unavailable: store.products.filter(p => !p.available).length,
    categories: categories.length,
  };

  const storeInfo = STORES.find(s => s.id === formData.specs?.store);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Panel Administrativo</h1>
            <p className="text-blue-100 text-sm mt-1">Gestor de Catálogo para Ensambladores</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => navigate('/')}
              className="bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Ver Tienda
            </button>
            <button
              onClick={handleLogout}
              className="bg-red-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-red-700 transition-colors"
            >
              Cerrar Sesión
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Estadísticas */}
        {!showForm && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-600">
              <p className="text-gray-600 text-sm font-medium">Total de Productos</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.total}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-600">
              <p className="text-gray-600 text-sm font-medium">Disponibles</p>
              <p className="text-3xl font-bold text-green-600 mt-2">{stats.available}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6 border-l-4 border-red-600">
              <p className="text-gray-600 text-sm font-medium">Agotados</p>
              <p className="text-3xl font-bold text-red-600 mt-2">{stats.unavailable}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6 border-l-4 border-purple-600">
              <p className="text-gray-600 text-sm font-medium">Categorías</p>
              <p className="text-3xl font-bold text-purple-600 mt-2">{stats.categories}</p>
            </div>
          </div>
        )}

        {/* Formulario */}
        {showForm && (
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">
              {editingId ? '✏️ Editar Producto' : '➕ Nuevo Producto'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Fila 1: Nombre y Rango de Precio */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nombre del Producto *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name || ''}
                    onChange={handleInputChange}
                    placeholder="Ej: Intel Core i9-13900K"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">💡 Nombre o modelo del componente</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Rango de Precio Recomendado ($)
                  </label>
                  <div className="flex gap-3">
                    <div className="flex-1">
                      <input
                        type="number"
                        placeholder="Mín"
                        value={priceRange.min || ''}
                        onChange={(e) => {
                          const min = parseFloat(e.target.value) || 0;
                          setPriceRange({ ...priceRange, min });
                          setFormData({ ...formData, price: min });
                        }}
                        step="0.01"
                        min="0"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                      <p className="text-xs text-gray-500 mt-1">Precio mínimo</p>
                    </div>
                    <div className="flex items-center pt-2">→</div>
                    <div className="flex-1">
                      <input
                        type="number"
                        placeholder="Máx"
                        value={priceRange.max || ''}
                        onChange={(e) => setPriceRange({ ...priceRange, max: parseFloat(e.target.value) || 0 })}
                        step="0.01"
                        min="0"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                      <p className="text-xs text-gray-500 mt-1">Precio máximo</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">💡 Los precios varían según la tienda y disponibilidad</p>
                </div>
              </div>

              {/* Fila 2: Categoría y Tienda */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Categoría *
                  </label>
                  <div className="flex gap-2">
                    <select
                      name="category"
                      value={formData.category || ''}
                      onChange={handleInputChange}
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                      required
                    >
                      <option value="">-- Selecciona una categoría --</option>
                      {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => setShowCategoryForm(!showCategoryForm)}
                      className="bg-purple-600 text-white px-4 py-3 rounded-lg hover:bg-purple-700 transition-colors font-semibold"
                      title="Agregar nueva categoría"
                    >
                      ➕
                    </button>
                  </div>

                  {/* Formulario de nueva categoría */}
                  {showCategoryForm && (
                    <div className="mt-3 p-4 bg-purple-50 rounded-lg border border-purple-200">
                      <p className="text-sm font-semibold text-gray-700 mb-2">Nueva Categoría</p>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={categoryToCreate}
                          onChange={(e) => setCategoryToCreate(e.target.value)}
                          placeholder="Ej: Ventiladores"
                          className="flex-1 px-3 py-2 border border-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
                        />
                        <button
                          type="button"
                          onClick={handleAddCategory}
                          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors font-semibold"
                        >
                          ✓
                        </button>
                      </div>
                      {/* Categorías existentes */}
                      <div className="mt-3 flex flex-wrap gap-2">
                        {categories.map(cat => (
                          <div key={cat} className="bg-white px-3 py-1 rounded-full text-sm font-medium text-gray-700 flex items-center gap-2 border border-gray-200">
                            {cat}
                            <button
                              type="button"
                              onClick={() => handleDeleteCategory(cat)}
                              className="text-red-600 hover:text-red-700 font-bold"
                            >
                              ✕
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Tienda Origen *
                  </label>
                  <div className="space-y-3">
                    {/* Select con opciones predefinidas */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">
                        Plataforma de Compra
                      </label>
                      <select
                        name="store"
                        value={formData.specs?.store || ''}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                        required
                      >
                        <option value="">-- Selecciona una plataforma --</option>
                        {STORES.map(st => (
                          <option key={st.id} value={st.id}>
                            {st.logo} {st.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Campo de vendedor oficial */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">
                        Vendedor/Tienda Oficial
                      </label>
                      <input
                        type="text"
                        placeholder="Ej: Netac Storage Store, Samsung Official Store, etc."
                        value={(formData.specs?.storeName as string) || ''}
                        onChange={(e) => {
                          setFormData({
                            ...formData,
                            specs: {
                              ...formData.specs,
                              storeName: e.target.value,
                            } as any,
                          });
                        }}
                        className="w-full px-4 py-3 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 bg-blue-50"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        💡 Nombre del vendedor oficial (genera más confianza)
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Fila 3: Link de Tienda */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Link del Producto en la Tienda *
                </label>
                <input
                  type="url"
                  name="storeLink"
                  value={formData.specs?.storeLink || ''}
                  onChange={handleInputChange}
                  placeholder="https://www.amazon.com/... o https://es.aliexpress.com/..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">Los usuarios podrán hacer clic para comprar en la tienda original</p>
              </div>

              {/* Fila 4: URL Imagen y Preview */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-4">
                  Imagen del Producto
                </label>

                {/* Tabs para elegir método */}
                <div className="flex gap-2 mb-4">
                  <button
                    type="button"
                    onClick={() => setUploadMethod('upload')}
                    className={`flex-1 py-2 px-4 rounded-lg font-semibold transition-colors ${
                      uploadMethod === 'upload'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    📤 Subir Imagen
                  </button>
                  <button
                    type="button"
                    onClick={() => setUploadMethod('url')}
                    className={`flex-1 py-2 px-4 rounded-lg font-semibold transition-colors ${
                      uploadMethod === 'url'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    🔗 Pegar URL
                  </button>
                </div>

                {/* Método 1: Subir archivo */}
                {uploadMethod === 'upload' && (
                  <div>
                    <div className="relative border-2 border-dashed border-blue-300 rounded-lg p-8 text-center hover:border-blue-600 transition-colors bg-blue-50">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        id="imageUpload"
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                      <label htmlFor="imageUpload" className="cursor-pointer block">
                        <p className="text-3xl mb-2">📁</p>
                        <p className="font-semibold text-gray-700">Haz clic o arrastra una imagen aquí</p>
                        <p className="text-xs text-gray-500 mt-1">Formatos: JPG, PNG, GIF, WebP (máx 5MB)</p>
                      </label>
                    </div>
                  </div>
                )}

                {/* Método 2: Pegar URL */}
                {uploadMethod === 'url' && (
                  <div>
                    <input
                      type="url"
                      placeholder="https://ejemplo.com/imagen.jpg"
                      value={
                        formData.imageUrl && !formData.imageUrl.startsWith('data:')
                          ? formData.imageUrl
                          : ''
                      }
                      onChange={handleImageChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                    <p className="text-xs text-gray-500 mt-2">
                      Puedes copiar la URL directa de una imagen desde Google Imágenes
                    </p>
                  </div>
                )}

                {/* Preview de imagen */}
                {imagePreview && (
                  <div className="mt-6 p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg border border-gray-200">
                    <p className="text-sm font-semibold text-gray-700 mb-3">✓ Vista previa:</p>
                    <div className="relative inline-block">
                      <img
                        src={imagePreview}
                        alt="Vista previa"
                        className="h-48 object-contain rounded-lg shadow-md"
                        onError={() => {
                          setImagePreview('');
                          alert('No se pudo cargar la imagen. Verifica la URL o intenta de nuevo.');
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setImagePreview('');
                          setFormData({ ...formData, imageUrl: '' });
                        }}
                        className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-7 h-7 flex items-center justify-center hover:bg-red-700 transition-colors font-bold"
                        title="Eliminar imagen"
                      >
                        ✕
                      </button>
                    </div>
                    <p className="text-xs text-gray-500 mt-3">
                      {uploadMethod === 'upload' ? '✓ Imagen subida correctamente' : '✓ Imagen cargada desde URL'}
                    </p>
                  </div>
                )}
              </div>

              {/* Descripción */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Descripción / Características
                </label>
                <textarea
                  name="description"
                  value={formData.description || ''}
                  onChange={handleInputChange}
                  placeholder="Describe las características principales: cores, RAM, velocidad, etc..."
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                ></textarea>
              </div>

              {/* Recomendación */}
              <div className="space-y-3">
                <label className="block text-sm font-semibold text-gray-700">Estado de Recomendación</label>
                <div className="flex items-center gap-4">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="available"
                      checked={formData.available === true}
                      onChange={() => setFormData({ ...formData, available: true })}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="ml-2 text-gray-700 font-medium">✅ Recomendado - En venta</span>
                  </label>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="available"
                      checked={formData.available === false}
                      onChange={() => setFormData({ ...formData, available: false })}
                      className="w-4 h-4 text-gray-600"
                    />
                    <span className="ml-2 text-gray-700 font-medium">⏸️ Agotado - No disponible</span>
                  </label>
                </div>
                <p className="text-xs text-gray-500">📌 Marca si el producto está disponible en la tienda recomendada</p>
              </div>

              {/* Botones */}
              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg hover:shadow-lg transition-all font-semibold"
                >
                  {editingId ? 'Actualizar Producto' : 'Crear Producto'}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Búsqueda y Botón */}
        {!showForm && (
          <div className="flex gap-4 mb-8">
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="🔍 Buscar productos por nombre o categoría..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-3 rounded-lg hover:shadow-lg transition-all font-semibold flex items-center gap-2"
            >
              ➕ Nuevo Producto
            </button>
          </div>
        )}

        {/* Tabla de Productos */}
        {!showForm && (
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            {filteredProducts.length === 0 ? (
              <div className="p-12 text-center">
                <p className="text-gray-500 text-lg">
                  {searchTerm ? '📭 No se encontraron productos' : '📭 Sin productos aún. ¡Crea el primero!'}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-gray-100 to-gray-50 border-b-2 border-gray-200">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Producto</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Categoría</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Tienda</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Precio</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Estado</th>
                      <th className="px-6 py-4 text-center text-sm font-bold text-gray-900">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map((product, index) => {
                      const storeData = STORES.find(s => s.id === product.specs?.store);
                      return (
                        <tr
                          key={product.id}
                          className={`border-b border-gray-100 hover:bg-blue-50 transition-colors ${
                            index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                          }`}
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              {product.imageUrl ? (
                                <img
                                  src={product.imageUrl}
                                  alt={product.name}
                                  className="w-10 h-10 rounded object-cover"
                                  onError={(e) => {
                                    (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Crect fill="%23e5e7eb" width="100" height="100"/%3E%3Ctext x="50" y="50" dominant-baseline="middle" text-anchor="middle" font-size="40" fill="%239ca3af"%3E%F0%9F%93%A6%3C/text%3E%3C/svg%3E';
                                  }}
                                />
                              ) : (
                                <div className="w-10 h-10 rounded bg-gray-200 flex items-center justify-center text-lg">
                                  📦
                                </div>
                              )}
                              <div>
                                <p className="font-semibold text-gray-900 text-sm">{product.name}</p>
                                <p className="text-xs text-gray-500">{product.id.slice(0, 8)}...</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                              {product.category}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            {storeData && (
                              <div className="space-y-1">
                                <div className={`inline-block bg-gradient-to-r ${storeData.color} text-white px-3 py-1 rounded-full text-sm font-semibold`}>
                                  {storeData.logo} {storeData.name}
                                </div>
                                {(product.specs?.storeName as string) && (
                                  <p className="text-xs text-gray-600 font-medium">
                                    👤 {product.specs.storeName}
                                  </p>
                                )}
                              </div>
                            )}
                          </td>
                          <td className="px-6 py-4">
                            <div className="space-y-1">
                              <p className="text-sm font-semibold text-gray-900">
                                ${parseFloat(String(product.price)).toFixed(2)}
                              </p>
                              <p className="text-xs text-gray-500">
                                💡 Precio referencial en {STORES.find(s => s.id === product.specs?.store)?.name || 'tienda'}
                              </p>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                                product.available
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-red-100 text-red-800'
                              }`}
                            >
                              {product.available ? '✅ Recomendado' : '⏸️ Agotado'}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex justify-center gap-2">
                              {product.specs?.storeLink && (
                                <a
                                  href={product.specs.storeLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="bg-orange-500 text-white px-3 py-2 rounded-lg hover:bg-orange-600 transition-colors font-medium text-sm"
                                  title="Ir a la tienda"
                                >
                                  🔗
                                </a>
                              )}
                              <button
                                onClick={() => handleEdit(product)}
                                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
                              >
                                ✏️
                              </button>
                              <button
                                onClick={() => handleDelete(product.id)}
                                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors font-medium text-sm"
                              >
                                🗑️
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Loading */}
        {store.loading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-gray-300 border-t-blue-600"></div>
          </div>
        )}

        {/* Error */}
        {store.error && (
          <div className="bg-red-50 border-l-4 border-red-600 rounded-lg p-4 mt-8">
            <p className="text-red-800 font-semibold">⚠️ Error: {store.error}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
