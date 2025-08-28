import User from '../models/User';

class AuthController {
  constructor() {
    this.currentUser = null;
    this.isAuthenticated = false;
  }

  // Registro de usuario
  async register(userData) {
    try {
      const user = new User(userData);
      const errors = user.validate();
      
      if (errors.length > 0) {
        throw new Error(errors.join(', '));
      }

      // Aquí normalmente se haría la llamada a la API
      // Por ahora simulamos el registro exitoso
      user.id = Date.now(); // ID temporal
      
      // Simular respuesta exitosa
      return {
        success: true,
        user: user.toJSON(),
        message: 'Usuario registrado exitosamente'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Login de usuario
  async login(email, password) {
    try {
      if (!email || !password) {
        throw new Error('Email y contraseña son requeridos');
      }

      // Aquí normalmente se haría la llamada a la API
      // Por ahora simulamos el login exitoso
      const mockUser = new User({
        id: 1,
        name: 'Usuario Demo',
        email: email,
        role: 'client'
      });

      this.currentUser = mockUser;
      this.isAuthenticated = true;

      // Guardar en localStorage
      localStorage.setItem('user', JSON.stringify(mockUser.toJSON()));
      localStorage.setItem('isAuthenticated', 'true');

      return {
        success: true,
        user: mockUser.toJSON(),
        message: 'Login exitoso'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Logout
  logout() {
    this.currentUser = null;
    this.isAuthenticated = false;
    
    localStorage.removeItem('user');
    localStorage.removeItem('isAuthenticated');
    
    return {
      success: true,
      message: 'Logout exitoso'
    };
  }

  // Verificar si el usuario está autenticado
  checkAuth() {
    const user = localStorage.getItem('user');
    const isAuth = localStorage.getItem('isAuthenticated');
    
    if (user && isAuth === 'true') {
      this.currentUser = User.fromJSON(JSON.parse(user));
      this.isAuthenticated = true;
      return true;
    }
    
    return false;
  }

  // Obtener usuario actual
  getCurrentUser() {
    return this.currentUser;
  }

  // Verificar si es admin
  isAdmin() {
    return this.currentUser && this.currentUser.role === 'admin';
  }

  // Cambiar contraseña
  async changePassword(currentPassword, newPassword) {
    try {
      if (!this.isAuthenticated) {
        throw new Error('Usuario no autenticado');
      }

      if (newPassword.length < 6) {
        throw new Error('La nueva contraseña debe tener al menos 6 caracteres');
      }

      // Aquí normalmente se haría la llamada a la API
      return {
        success: true,
        message: 'Contraseña cambiada exitosamente'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
}

export default new AuthController();
