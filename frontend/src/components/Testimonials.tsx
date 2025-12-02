import React from 'react';

interface Testimonial {
  id: string;
  clientName: string;
  message: string;
  rating: number;
  featured: boolean;
  date?: string;
  projectType?: string;
}

interface TestimonialsProps {
  testimonials: Testimonial[];
  loading?: boolean;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ testimonials, loading = false }) => {
  if (loading) {
    return (
      <div className="flex justify-center py-16">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-300 border-t-purple-600"></div>
      </div>
    );
  }

  if (testimonials.length === 0) {
    return (
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-600">No hay testimonios disponibles</p>
        </div>
      </section>
    );
  }

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className={`text-xl ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
          >
            ★
          </span>
        ))}
      </div>
    );
  };

  const projectTypeEmojis: Record<string, string> = {
    gaming: '🎮',
    work: '💼',
    streaming: '📹',
    budget: '💰',
    'high-end': '👑',
  };

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="max-w-6xl mx-auto">
        {/* Título */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Opiniones de Clientes</h2>
          <p className="text-gray-600 text-lg">Experiencias reales de nuestros clientes satisfechos</p>
        </div>

        {/* Grid de testimonios */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow p-6 border-l-4 border-purple-500"
            >
              {/* Rating */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex flex-col">
                  <p className="font-semibold text-gray-900">{testimonial.clientName}</p>
                  {testimonial.projectType && (
                    <span className="text-xs text-gray-600 mt-1">
                      {projectTypeEmojis[testimonial.projectType] || '🖥️'} {testimonial.projectType}
                    </span>
                  )}
                </div>
                <div className="text-right">
                  {renderStars(testimonial.rating)}
                </div>
              </div>

              {/* Mensaje */}
              <p className="text-gray-700 mb-4 line-clamp-4 leading-relaxed">
                "{testimonial.message}"
              </p>

              {/* Fecha */}
              {testimonial.date && (
                <p className="text-xs text-gray-500 text-right">
                  {new Date(testimonial.date).toLocaleDateString('es-ES', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Sección de CTA */}
        <div className="mt-12 bg-white rounded-lg shadow-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-3">¿Listo para tu PC personalizada?</h3>
          <p className="text-gray-600 mb-6">Únete a cientos de clientes satisfechos con nuestros ensamblajes profesionales</p>
          <button className="bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors">
            Solicita tu Presupuesto
          </button>
        </div>
      </div>
    </section>
  );
};
