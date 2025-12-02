import React from 'react';
import { Link } from 'react-router-dom';

export const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 text-2xl font-bold hover:opacity-90"
          >
            <span className="bg-white text-blue-600 px-3 py-1 rounded-lg font-bold">
              PC
            </span>
            <span>BuildPro</span>
          </Link>

          {/* Navegación */}
          <nav className="flex gap-6">
            <Link
              to="/"
              className="hover:text-blue-200 transition-colors font-medium"
            >
              Inicio
            </Link>
            <Link
              to="/catalog"
              className="hover:text-blue-200 transition-colors font-medium"
            >
              Catálogo
            </Link>
            <a
              href="/#servicios"
              className="hover:text-blue-200 transition-colors font-medium"
            >
              Servicios
            </a>
            <a
              href="/#contacto"
              className="hover:text-blue-200 transition-colors font-medium"
            >
              Contacto
            </a>
            <Link
              to="/admin"
              className="hover:text-blue-200 transition-colors font-medium"
            >
              Admin
            </Link>
          </nav>

          {/* Información de contacto */}
          <div className="text-right text-sm">
            <p>Ensambles Personalizados de PC</p>
            <p className="text-blue-100">Calidad y Profesionalismo</p>
          </div>
        </div>
      </div>
    </header>
  );
};
