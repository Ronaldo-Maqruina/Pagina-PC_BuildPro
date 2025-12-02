import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  try {
    console.log('🌱 Iniciando seeding de datos de prueba...');

    // Limpiar datos existentes (opcional)
    await prisma.assemblyComponent.deleteMany();
    await prisma.portfolio.deleteMany();
    await prisma.assembly.deleteMany();
    await prisma.product.deleteMany();
    await prisma.service.deleteMany();
    await prisma.testimonial.deleteMany();
    console.log('✅ Base de datos limpiada');

    // 1. CREAR SERVICIOS
    const services = await prisma.service.createMany({
      data: [
        {
          name: 'Ensamblaje Completo',
          description: 'Instalación profesional de todos los componentes con garantía y testing completo',
          price: 50.00,
          duration: '4-6 horas',
          icon: '🔧',
          active: true
        },
        {
          name: 'Upgrade de PC',
          description: 'Mejora de componentes en tu PC actual. Incluye actualización de BIOS y drivers',
          price: 30.00,
          duration: '2-3 horas',
          icon: '⬆️',
          active: true
        },
        {
          name: 'Mantenimiento y Limpieza',
          description: 'Limpieza interna, reemplazo de pasta térmica, optimización de cables',
          price: 25.00,
          duration: '1-2 horas',
          icon: '🧹',
          active: true
        },
        {
          name: 'Instalación de Sistema Operativo',
          description: 'Instalación y configuración de Windows, Linux u otro SO de tu elección',
          price: 35.00,
          duration: '1-2 horas',
          icon: '🪟',
          active: true
        },
        {
          name: 'Configuración RGB y Personalización',
          description: 'Instalación y configuración de iluminación RGB, ventiladores y personalización estética',
          price: 40.00,
          duration: '2-3 horas',
          icon: '🌈',
          active: true
        }
      ]
    });
    console.log(`✅ ${services.count} servicios creados`);

    // 2. CREAR PRODUCTOS
    const products = await prisma.product.createMany({
      data: [
        {
          name: 'AMD Ryzen 7 7700X',
          category: 'CPU',
          price: 449.99,
          priceMin: 429.99,
          priceMax: 469.99,
          description: 'Procesador de 8 núcleos, 16 hilos a 5.4 GHz. Socket AM5. TDP 105W. Rendimiento excepcional para gaming y productividad.',
          imageUrl: 'https://images.unsplash.com/photo-1590927386792-b29c0eb89fc1?w=400&q=80',
          specs: { storeName: 'Amazon', storeLink: 'https://amazon.com' },
          available: true
        },
        {
          name: 'NVIDIA GeForce RTX 4070',
          category: 'GPU',
          price: 599.99,
          priceMin: 579.99,
          priceMax: 649.99,
          description: 'Tarjeta gráfica con VRAM 12GB GDDR6X. CUDA cores 5888. PCIe 4.0. Ideal para gaming en 1440p y 4K.',
          imageUrl: 'https://images.unsplash.com/photo-1587829191301-923746cdc798?w=400&q=80',
          specs: { storeName: 'Amazon', storeLink: 'https://amazon.com' },
          available: true
        },
        {
          name: 'Kingston Fury DDR5 32GB',
          category: 'RAM',
          price: 249.99,
          priceMin: 229.99,
          priceMax: 279.99,
          description: 'Memoria RAM DDR5 32GB (2x16GB). 6000 MHz. Latencia CAS 30. RGB sincronizable. Garantía de por vida.',
          imageUrl: 'https://images.unsplash.com/photo-1562976540-1bee45b81d18?w=400&q=80',
          specs: { storeName: 'AliExpress', storeLink: 'https://aliexpress.com' },
          available: true
        },
        {
          name: 'Samsung 990 Pro 2TB',
          category: 'SSD',
          price: 179.99,
          priceMin: 169.99,
          priceMax: 199.99,
          description: 'SSD NVMe PCIe 4.0. Velocidad 7100 MB/s lectura. 6000 MB/s escritura. Ideal para gaming y productividad.',
          imageUrl: 'https://images.unsplash.com/photo-1535223289827-42f1b9caaae8?w=400&q=80',
          specs: { storeName: 'Local', storeLink: '' },
          available: true
        },
        {
          name: 'Corsair RM850X',
          category: 'PSU',
          price: 119.99,
          priceMin: 109.99,
          priceMax: 139.99,
          description: 'Fuente de poder modular 850W 80+ Gold. Certificación 80 Plus Gold. Garantía 10 años. Ventilador silencioso.',
          imageUrl: 'https://images.unsplash.com/photo-1587829191301-923746cdc798?w=400&q=80',
          specs: { storeName: 'Amazon', storeLink: 'https://amazon.com' },
          available: true
        },
        {
          name: 'Be Quiet! Dark Rock Pro 4',
          category: 'Cooling',
          price: 89.99,
          priceMin: 79.99,
          priceMax: 99.99,
          description: 'Cooler de aire de alto rendimiento. Compatible con Intel y AMD. Disipador de cobre y aluminio. Muy silencioso.',
          imageUrl: 'https://images.unsplash.com/photo-1587829191301-923746cdc798?w=400&q=80',
          specs: { storeName: 'MercadoLibre', storeLink: 'https://mercadolibre.com' },
          available: true
        },
        {
          name: 'ASUS ROG STRIX X870-E',
          category: 'Motherboard',
          price: 399.99,
          priceMin: 379.99,
          priceMax: 429.99,
          description: 'Placa madre socket AM5 con chipset X870-E. PCIe 5.0. WiFi 7. Conectividad USB 3.2 Gen 2x2. RGB Aura Sync.',
          imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
          specs: { storeName: 'Amazon', storeLink: 'https://amazon.com' },
          available: true
        },
        {
          name: 'Corsair iCUE 4000D Airflow',
          category: 'Case',
          price: 94.99,
          priceMin: 84.99,
          priceMax: 104.99,
          description: 'Gabinete mid-tower con panel frontal ventilado. Soporta radiadores hasta 280mm. Espacio para 6 ventiladores.',
          imageUrl: 'https://images.unsplash.com/photo-1614008375915-b2dbe8e179d0?w=400&q=80',
          specs: { storeName: 'Local', storeLink: '' },
          available: true
        }
      ]
    });
    console.log(`✅ ${products.count} productos creados`);

    // 3. CREAR ASSEMBLIES
    const assemblies = await prisma.assembly.createMany({
      data: [
        {
          name: 'Gaming Pro 2024',
          description: 'PC de alto rendimiento para gaming en 1440p a 144+ FPS. Componentes de última generación con garantía de fabricante.',
          type: 'gaming',
          totalPrice: 2850.00,
          featured: true
        },
        {
          name: 'Workstation Profesional',
          description: 'PC configurada para diseño gráfico, video editing y renderizado. 64GB RAM, procesador HEDT, GPU profesional.',
          type: 'work',
          totalPrice: 3500.00,
          featured: true
        },
        {
          name: 'Streaming Master',
          description: 'PC optimizada para streaming con capacidad de captura de múltiples fuentes. 32GB RAM, procesador multi-core.',
          type: 'streaming',
          totalPrice: 2200.00,
          featured: true
        }
      ]
    });
    console.log(`✅ ${assemblies.count} builds creados`);

    // Obtener los IDs de los productos y builds para relaciones
    const allProducts = await prisma.product.findMany();
    const allAssemblies = await prisma.assembly.findMany();

    // 4. CREAR ASSEMBLY COMPONENTS
    const cpuId = allProducts.find(p => p.name === 'AMD Ryzen 7 7700X')?.id;
    const gpuId = allProducts.find(p => p.name === 'NVIDIA GeForce RTX 4070')?.id;
    const ramId = allProducts.find(p => p.name === 'Kingston Fury DDR5 32GB')?.id;
    const ssdId = allProducts.find(p => p.name === 'Samsung 990 Pro 2TB')?.id;
    const psuId = allProducts.find(p => p.name === 'Corsair RM850X')?.id;
    const coolerId = allProducts.find(p => p.name === 'Be Quiet! Dark Rock Pro 4')?.id;
    const moboId = allProducts.find(p => p.name === 'ASUS ROG STRIX X870-E')?.id;
    const caseId = allProducts.find(p => p.name === 'Corsair iCUE 4000D Airflow')?.id;

    const gamingId = allAssemblies.find(a => a.name === 'Gaming Pro 2024')?.id;
    const workstationId = allAssemblies.find(a => a.name === 'Workstation Profesional')?.id;
    const streamingId = allAssemblies.find(a => a.name === 'Streaming Master')?.id;

    // Gaming Pro components
    await prisma.assemblyComponent.createMany({
      data: [
        { assemblyId: gamingId, productId: cpuId, quantity: 1 },
        { assemblyId: gamingId, productId: gpuId, quantity: 1 },
        { assemblyId: gamingId, productId: ramId, quantity: 1 },
        { assemblyId: gamingId, productId: ssdId, quantity: 1 },
        { assemblyId: gamingId, productId: psuId, quantity: 1 },
        { assemblyId: gamingId, productId: coolerId, quantity: 1 },
        { assemblyId: gamingId, productId: moboId, quantity: 1 },
        { assemblyId: gamingId, productId: caseId, quantity: 1 }
      ]
    });

    // Workstation components
    await prisma.assemblyComponent.createMany({
      data: [
        { assemblyId: workstationId, productId: cpuId, quantity: 1 },
        { assemblyId: workstationId, productId: gpuId, quantity: 1 },
        { assemblyId: workstationId, productId: ramId, quantity: 2 },
        { assemblyId: workstationId, productId: ssdId, quantity: 1 },
        { assemblyId: workstationId, productId: psuId, quantity: 1 },
        { assemblyId: workstationId, productId: coolerId, quantity: 1 }
      ]
    });

    // Streaming components
    await prisma.assemblyComponent.createMany({
      data: [
        { assemblyId: streamingId, productId: cpuId, quantity: 1 },
        { assemblyId: streamingId, productId: gpuId, quantity: 1 },
        { assemblyId: streamingId, productId: ramId, quantity: 1 },
        { assemblyId: streamingId, productId: ssdId, quantity: 1 },
        { assemblyId: streamingId, productId: psuId, quantity: 1 }
      ]
    });
    console.log(`✅ Componentes de assemblies creados`);

    // 5. CREAR PORTFOLIO IMAGES
    await prisma.portfolio.createMany({
      data: [
        {
          assemblyId: gamingId,
          imageUrl: 'https://images.unsplash.com/photo-1587829191301-923746cdc798?w=800&q=80',
          title: 'Exterior del Case - Vista Frontal',
          description: 'Case Corsair iCUE 4000D Airflow con ventanas de vidrio templado y ventiladores RGB',
          order: 1
        },
        {
          assemblyId: gamingId,
          imageUrl: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=800&q=80',
          title: 'Interior - Cables Organizados',
          description: 'Cables organizados profesionalmente con cable combs y gestión de aire optimizada',
          order: 2
        },
        {
          assemblyId: gamingId,
          imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80',
          title: 'Tarjeta Gráfica NVIDIA RTX 4070',
          description: 'GPU instalada y testeada. Temperatura normal de operación alcanzada',
          order: 3
        },
        {
          assemblyId: workstationId,
          imageUrl: 'https://images.unsplash.com/photo-1596933247907-e4b0bda3b7d3?w=800&q=80',
          title: 'Workstation Completa',
          description: 'Sistema montado y en funcionamiento con aplicaciones de diseño',
          order: 1
        },
        {
          assemblyId: workstationId,
          imageUrl: 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=800&q=80',
          title: 'RAM de Profesional - 64GB',
          description: 'Memoria RAM Kingston Fury DDR5 de alto rendimiento instalada',
          order: 2
        }
      ]
    });
    console.log(`✅ Fotos de portfolio creadas`);

    // 6. CREAR TESTIMONIOS
    await prisma.testimonial.createMany({
      data: [
        {
          clientName: 'Juan García Martínez',
          message: 'Excelente servicio. Mi PC gamer quedó perfecta. Muy profesional en la instalación y testing. La recomiendo 100%.',
          rating: 5,
          featured: true
        },
        {
          clientName: 'María López Rodríguez',
          message: 'Entregó en tiempo y forma. Muy atentos a los detalles. La workstation quedó optimizada y corriendo mejor de lo esperado.',
          rating: 5,
          featured: true
        },
        {
          clientName: 'Carlos Fernández',
          message: 'Increíble la atención al cliente. Surgieron algunos cambios en el proyecto y siempre estuvieron disponibles para ajustar.',
          rating: 5,
          featured: true
        },
        {
          clientName: 'Ana Moreno',
          message: 'Mi PC para streaming funciona de maravilla. Ceros problemas en las transmisiones. Muy recomendado.',
          rating: 5,
          featured: true
        },
        {
          clientName: 'Roberto Silva',
          message: 'Presupuesto justo, transparencia en los precios y componentes. No hay sorpresas. Muy satisfecho con el resultado.',
          rating: 5,
          featured: true
        },
        {
          clientName: 'Sandra Gómez',
          message: 'La garantía y soporte post-venta es excelente. Cualquier duda que surgió fue resuelta de inmediato.',
          rating: 5,
          featured: true
        }
      ]
    });
    console.log(`✅ 6 testimonios creados`);

    console.log('\n✨ ¡Seeding completado exitosamente!');
  } catch (error) {
    console.error('❌ Error durante seeding:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  });
