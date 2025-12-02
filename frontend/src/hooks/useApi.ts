import { useState, useEffect } from 'react';
import axios from 'axios';

interface UseApiOptions {
  skip?: boolean;
  dependencies?: any[];
}

export function useApi<T>(
  url: string,
  options: UseApiOptions = {}
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (options.skip) {
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}${url}`);
        setData(response.data);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Error al cargar datos';
        setError(message);
        console.error('API Error:', message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, options.dependencies || [url]);

  return { data, loading, error };
}

export function useFeaturedAssemblies() {
  return useApi('/assemblies?featured=true&limit=5');
}

export function useServices() {
  return useApi('/services?active=true&limit=10');
}

export function useFeaturedTestimonials() {
  return useApi('/testimonials?featured=true&limit=6');
}

export function useAssemblyById(id: string) {
  return useApi(`/assemblies/${id}`);
}

export function usePortfolioByAssembly(assemblyId: string) {
  return useApi(`/portfolio/assembly/${assemblyId}?limit=20`);
}
