import React, { useEffect, useState } from 'react';
import { FeaturedAssemblies } from '../components/FeaturedAssemblies';
import { PortfolioGallery } from '../components/PortfolioGallery';
import { Services } from '../components/Services';
import { Testimonials } from '../components/Testimonials';
import {
  useFeaturedAssemblies,
  useServices,
  useFeaturedTestimonials
} from '../hooks/useApi';

interface Service {
  id: string;
  name: string;
  description: string;
  price?: number;
  duration?: string;
  icon?: string;
  active: boolean;
}

interface Assembly {
  id: string;
  name: string;
  description?: string;
  type: string;
  totalPrice: number;
  featured: boolean;
  images?: Array<{ url: string; title: string }>;
}

interface Testimonial {
  id: string;
  clientName: string;
  message: string;
  rating: number;
  featured: boolean;
  date?: string;
  projectType?: string;
}

export const HomePage: React.FC = () => {
  const { data: assemblyData, loading: assemblyLoading } = useFeaturedAssemblies();
  const { data: serviceData, loading: serviceLoading } = useServices();
  const { data: testimonialData, loading: testimonialLoading } = useFeaturedTestimonials();

  const assemblies: Assembly[] = Array.isArray(assemblyData)
    ? assemblyData
    : (assemblyData as any)?.assemblies || [];

  const services: Service[] = Array.isArray(serviceData)
    ? serviceData
    : (serviceData as any)?.services || [];

  const testimonials: Testimonial[] = Array.isArray(testimonialData)
    ? testimonialData
    : (testimonialData as any)?.testimonials || [];

  const loading = assemblyLoading || serviceLoading || testimonialLoading;

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-96 bg-gradient-to-br from-blue-600 to-indigo-800 text-white overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255,255,255,0.1) 0%, transparent 50%)'
          }} />
        </div>

        <div className="relative h-full flex items-center justify-center px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              PCs Ensambladas Profesionalmente
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8">
              Construimos la PC perfecta para gaming, trabajo y streaming con recomendaciones expertas
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                Ver Builds Destacados
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors">
                Solicitar Presupuesto
              </button>
            </div>
          </div>
        </div>

        {/* Onda decorativa */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg className="w-full h-16" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path
              d="M0,50 Q300,0 600,50 T1200,50 L1200,120 L0,120 Z"
              fill="white"
              opacity="0.1"
            />
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-blue-600 mb-2">500+</p>
              <p className="text-gray-600">PCs Ensambladas</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-green-600 mb-2">98%</p>
              <p className="text-gray-600">Clientes Satisfechos</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-purple-600 mb-2">7+</p>
              <p className="text-gray-600">Años de Experiencia</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Assemblies */}
      <FeaturedAssemblies assemblies={assemblies} loading={loading} />

      {/* Services Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Servicios Profesionales</h2>
            <p className="text-gray-600 text-lg">Soluciones completas para tus necesidades de hardware</p>
          </div>
          <Services services={services} loading={loading} />
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">¿Por qué elegirnos?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: '🛠️',
                title: 'Ensamblaje Experto',
                description: 'Instalación profesional con compatibilidad garantizada'
              },
              {
                icon: '💰',
                title: 'Mejores Precios',
                description: 'Comparamos en múltiples tiendas para darte el mejor costo'
              },
              {
                icon: '📋',
                title: 'Transparencia',
                description: 'Sabes exactamente dónde comprar cada componente'
              },
              {
                icon: '🔒',
                title: 'Garantía',
                description: 'Respaldo y soporte después de tu compra'
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow text-center">
                <p className="text-5xl mb-4">{item.icon}</p>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials testimonials={testimonials} loading={loading} />

      {/* CTA Final Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-blue-600 to-indigo-800 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Comienza tu Proyecto Hoy</h2>
          <p className="text-xl text-blue-100 mb-8">
            Cuéntanos qué necesitas y crearemos tu PC ideal con recomendaciones personalizadas
          </p>
          <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transition-colors">
            Solicitar Presupuesto Gratuito
          </button>
        </div>
      </section>
    </div>
  );
};
