import React from 'react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Compañía */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">BuildPro</h3>
            <p className="text-sm">
              Soluciones profesionales en ensambles de PC personalizados.
            </p>
          </div>

          {/* Productos */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Productos</h3>
            <ul className="text-sm space-y-2">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Procesadores
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Tarjetas Gráficas
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Memorias RAM
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Almacenamiento
                </a>
              </li>
            </ul>
          </div>

          {/* Soporte */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Soporte</h3>
            <ul className="text-sm space-y-2">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Centro de Ayuda
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Contacto
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Legal</h3>
            <ul className="text-sm space-y-2">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Términos de Servicio
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Privacidad
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Cookies
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Separador */}
        <div className="border-t border-gray-700 pt-8">
          {/* Copyright */}
          <div className="text-center text-sm text-gray-400">
            <p>
              &copy; {currentYear} BuildPro. Todos los derechos reservados.
            </p>
            <p className="mt-2">
              Diseñado con{' '}
              <span className="text-red-500">❤</span> para profesionales
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
