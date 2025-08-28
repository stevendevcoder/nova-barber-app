class User {
  constructor(data = {}) {
    this.id = data.id || null;
    this.name = data.name || '';
    this.email = data.email || '';
    this.password = data.password || '';
    this.phone = data.phone || '';
    this.role = data.role || 'client'; // 'client' o 'admin'
    this.createdAt = data.createdAt || new Date();
    this.updatedAt = data.updatedAt || new Date();
  }

  // Validaciones
  validate() {
    const errors = [];
    
    if (!this.name.trim()) errors.push('El nombre es requerido');
    if (!this.email.trim()) errors.push('El email es requerido');
    if (!this.password.trim()) errors.push('La contraseña es requerida');
    if (this.password.length < 6) errors.push('La contraseña debe tener al menos 6 caracteres');
    
    return errors;
  }

  // Convertir a objeto plano
  toJSON() {
    const { password, ...userData } = this;
    return userData;
  }

  // Crear desde datos
  static fromJSON(data) {
    return new User(data);
  }
}

export default User;
