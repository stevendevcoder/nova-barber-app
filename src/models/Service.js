class Service {
  constructor(data = {}) {
    this.id = data.id || null;
    this.name = data.name || '';
    this.description = data.description || '';
    this.price = data.price || 0;
    this.duration = data.duration || 30; // duración en minutos
    this.category = data.category || 'general'; // 'corte', 'barba', 'cejas', 'combo'
    this.isActive = data.isActive !== undefined ? data.isActive : true;
    this.image = data.image || '';
    this.createdAt = data.createdAt || new Date();
    this.updatedAt = data.updatedAt || new Date();
  }

  // Validaciones
  validate() {
    const errors = [];
    
    if (!this.name.trim()) errors.push('El nombre del servicio es requerido');
    if (!this.description.trim()) errors.push('La descripción es requerida');
    if (this.price <= 0) errors.push('El precio debe ser mayor a 0');
    if (this.duration <= 0) errors.push('La duración debe ser mayor a 0');
    
    return errors;
  }

  // Formatear precio
  formatPrice() {
    return `$${this.price.toFixed(2)}`;
  }

  // Formatear duración
  formatDuration() {
    const hours = Math.floor(this.duration / 60);
    const minutes = this.duration % 60;
    
    if (hours > 0) {
      return `${hours}h ${minutes > 0 ? `${minutes}min` : ''}`.trim();
    }
    return `${minutes}min`;
  }

  // Convertir a objeto plano
  toJSON() {
    return { ...this };
  }

  // Crear desde datos
  static fromJSON(data) {
    return new Service(data);
  }
}

export default Service;
