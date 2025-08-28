class Appointment {
  constructor(data = {}) {
    this.id = data.id || null;
    this.userId = data.userId || null;
    this.serviceId = data.serviceId || null;
    this.date = data.date ? new Date(data.date) : new Date();
    this.time = data.time || '';
    this.status = data.status || 'pending'; // 'pending', 'confirmed', 'cancelled', 'completed'
    this.notes = data.notes || '';
    this.totalPrice = data.totalPrice || 0;
    this.createdAt = data.createdAt || new Date();
    this.updatedAt = data.updatedAt || new Date();
    
    // Relaciones (opcionales)
    this.user = data.user || null;
    this.service = data.service || null;
  }

  // Validaciones
  validate() {
    const errors = [];
    
    if (!this.userId) errors.push('El usuario es requerido');
    if (!this.serviceId) errors.push('El servicio es requerido');
    if (!this.date) errors.push('La fecha es requerida');
    if (!this.time) errors.push('La hora es requerida');
    
    // Validar que la fecha no sea en el pasado
    if (this.date < new Date()) {
      errors.push('La fecha no puede ser en el pasado');
    }
    
    return errors;
  }

  // Verificar si la cita está disponible
  isAvailable() {
    return this.status === 'pending' || this.status === 'confirmed';
  }

  // Verificar si la cita puede ser cancelada
  canBeCancelled() {
    const now = new Date();
    const appointmentDate = new Date(this.date);
    const diffHours = (appointmentDate - now) / (1000 * 60 * 60);
    
    return this.status === 'confirmed' && diffHours >= 24; // Solo se puede cancelar con 24h de anticipación
  }

  // Formatear fecha
  formatDate() {
    return this.date.toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  // Formatear hora
  formatTime() {
    return this.time;
  }

  // Obtener estado en español
  getStatusText() {
    const statusMap = {
      'pending': 'Pendiente',
      'confirmed': 'Confirmada',
      'cancelled': 'Cancelada',
      'completed': 'Completada'
    };
    return statusMap[this.status] || this.status;
  }

  // Convertir a objeto plano
  toJSON() {
    return { ...this };
  }

  // Crear desde datos
  static fromJSON(data) {
    return new Appointment(data);
  }
}

export default Appointment;
