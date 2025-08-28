import Service from '../models/Service';

class ServiceController {
  constructor() {
    this.services = this.loadMockServices();
  }

  // Cargar servicios de ejemplo
  loadMockServices() {
    return [
      new Service({
        id: 1,
        name: 'CORTE DE PELO',
        description: 'Corte de pelo personalizado, adaptado a tu estilo y preferencias, con técnicas modernas y atención al detalle.',
        price: 25.00,
        duration: 30,
        category: 'corte',
        image: 'scissors-icon'
      }),
      new Service({
        id: 2,
        name: 'CEJAS Y DISEÑO',
        description: 'Modelado y diseño de cejas que realzan tu rostro, con precisión y estilo personalizado.',
        price: 15.00,
        duration: 20,
        category: 'cejas',
        image: 'razor-icon'
      }),
      new Service({
        id: 3,
        name: 'BARBA',
        description: 'Afeitado y diseño de barba con estilo, precisión y cuidado, para un look impecable.',
        price: 20.00,
        duration: 25,
        category: 'barba',
        image: 'beard-icon'
      }),
      new Service({
        id: 4,
        name: 'CORTE + BARBA',
        description: 'Combo completo de corte de pelo y diseño de barba con descuento especial.',
        price: 40.00,
        duration: 55,
        category: 'combo',
        image: 'combo-icon'
      })
    ];
  }

  // Obtener todos los servicios
  async getAllServices() {
    try {
      // Aquí normalmente se haría la llamada a la API
      return {
        success: true,
        services: this.services.filter(service => service.isActive),
        message: 'Servicios obtenidos exitosamente'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Obtener servicio por ID
  async getServiceById(id) {
    try {
      const service = this.services.find(s => s.id === parseInt(id));
      
      if (!service) {
        throw new Error('Servicio no encontrado');
      }

      return {
        success: true,
        service: service.toJSON(),
        message: 'Servicio obtenido exitosamente'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Obtener servicios por categoría
  async getServicesByCategory(category) {
    try {
      const filteredServices = this.services.filter(
        service => service.category === category && service.isActive
      );

      return {
        success: true,
        services: filteredServices.map(service => service.toJSON()),
        message: `Servicios de ${category} obtenidos exitosamente`
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Crear nuevo servicio (solo admin)
  async createService(serviceData) {
    try {
      const service = new Service(serviceData);
      const errors = service.validate();
      
      if (errors.length > 0) {
        throw new Error(errors.join(', '));
      }

      service.id = Date.now(); // ID temporal
      this.services.push(service);

      return {
        success: true,
        service: service.toJSON(),
        message: 'Servicio creado exitosamente'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Actualizar servicio (solo admin)
  async updateService(id, serviceData) {
    try {
      const serviceIndex = this.services.findIndex(s => s.id === parseInt(id));
      
      if (serviceIndex === -1) {
        throw new Error('Servicio no encontrado');
      }

      const updatedService = new Service({
        ...this.services[serviceIndex],
        ...serviceData,
        id: parseInt(id),
        updatedAt: new Date()
      });

      const errors = updatedService.validate();
      if (errors.length > 0) {
        throw new Error(errors.join(', '));
      }

      this.services[serviceIndex] = updatedService;

      return {
        success: true,
        service: updatedService.toJSON(),
        message: 'Servicio actualizado exitosamente'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Eliminar servicio (solo admin)
  async deleteService(id) {
    try {
      const serviceIndex = this.services.findIndex(s => s.id === parseInt(id));
      
      if (serviceIndex === -1) {
        throw new Error('Servicio no encontrado');
      }

      // En lugar de eliminar, desactivar
      this.services[serviceIndex].isActive = false;
      this.services[serviceIndex].updatedAt = new Date();

      return {
        success: true,
        message: 'Servicio eliminado exitosamente'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Buscar servicios por nombre
  async searchServices(query) {
    try {
      const searchTerm = query.toLowerCase();
      const filteredServices = this.services.filter(
        service => 
          service.isActive && 
          (service.name.toLowerCase().includes(searchTerm) ||
           service.description.toLowerCase().includes(searchTerm))
      );

      return {
        success: true,
        services: filteredServices.map(service => service.toJSON()),
        message: 'Búsqueda completada exitosamente'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
}

export default new ServiceController();
