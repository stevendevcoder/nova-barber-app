// Validaciones de formularios
export const validators = {
  // Validar email
  email: (value) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!value) return 'El email es requerido';
    if (!emailRegex.test(value)) return 'El email no es válido';
    return null;
  },

  // Validar contraseña
  password: (value) => {
    if (!value) return 'La contraseña es requerida';
    if (value.length < 6) return 'La contraseña debe tener al menos 6 caracteres';
    if (value.length > 50) return 'La contraseña no puede tener más de 50 caracteres';
    return null;
  },

  // Validar nombre
  name: (value) => {
    if (!value) return 'El nombre es requerido';
    if (value.length < 2) return 'El nombre debe tener al menos 2 caracteres';
    if (value.length > 50) return 'El nombre no puede tener más de 50 caracteres';
    if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(value)) {
      return 'El nombre solo puede contener letras y espacios';
    }
    return null;
  },

  // Validar teléfono
  phone: (value) => {
    if (!value) return 'El teléfono es requerido';
    if (!/^[\d\s\-\+\(\)]+$/.test(value)) {
      return 'El teléfono solo puede contener números, espacios, guiones y paréntesis';
    }
    if (value.replace(/\D/g, '').length < 10) {
      return 'El teléfono debe tener al menos 10 dígitos';
    }
    return null;
  },

  // Validar fecha
  date: (value) => {
    if (!value) return 'La fecha es requerida';
    
    const selectedDate = new Date(value);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
      return 'La fecha no puede ser en el pasado';
    }
    
    return null;
  },

  // Validar hora
  time: (value) => {
    if (!value) return 'La hora es requerida';
    
    const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
    if (!timeRegex.test(value)) {
      return 'El formato de hora no es válido (HH:MM)';
    }
    
    const [hours, minutes] = value.split(':').map(Number);
    if (hours < 9 || hours > 18) {
      return 'El horario debe estar entre 9:00 y 18:00';
    }
    
    return null;
  },

  // Validar mensaje
  message: (value) => {
    if (!value) return 'El mensaje es requerido';
    if (value.length < 10) return 'El mensaje debe tener al menos 10 caracteres';
    if (value.length > 500) return 'El mensaje no puede tener más de 500 caracteres';
    return null;
  },

  // Validar precio
  price: (value) => {
    if (!value) return 'El precio es requerido';
    if (isNaN(value) || value <= 0) return 'El precio debe ser un número mayor a 0';
    if (value > 1000) return 'El precio no puede ser mayor a $1000';
    return null;
  },

  // Validar duración
  duration: (value) => {
    if (!value) return 'La duración es requerida';
    if (isNaN(value) || value <= 0) return 'La duración debe ser un número mayor a 0';
    if (value > 180) return 'La duración no puede ser mayor a 180 minutos';
    return null;
  }
};

// Validar formulario completo
export const validateForm = (formData, validationRules) => {
  const errors = {};
  
  Object.keys(validationRules).forEach(field => {
    const value = formData[field];
    const validator = validationRules[field];
    
    if (Array.isArray(validator)) {
      // Múltiples validadores
      for (const rule of validator) {
        const error = rule(value);
        if (error) {
          errors[field] = error;
          break;
        }
      }
    } else {
      // Un solo validador
      const error = validator(value);
      if (error) {
        errors[field] = error;
      }
    }
  });
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

// Validar campo individual
export const validateField = (value, validator) => {
  if (Array.isArray(validator)) {
    for (const rule of validator) {
      const error = rule(value);
      if (error) return error;
    }
    return null;
  }
  return validator(value);
};

// Sanitizar entrada de texto
export const sanitizeText = (text) => {
  if (!text) return '';
  
  return text
    .trim()
    .replace(/[<>]/g, '') // Remover < y >
    .replace(/&/g, '&amp;') // Escapar &
    .replace(/"/g, '&quot;') // Escapar "
    .replace(/'/g, '&#x27;') // Escapar '
    .replace(/\//g, '&#x2F;'); // Escapar /
};

// Formatear número de teléfono
export const formatPhone = (phone) => {
  if (!phone) return '';
  
  const cleaned = phone.replace(/\D/g, '');
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
  
  if (match) {
    return `(${match[1]}) ${match[2]}-${match[3]}`;
  }
  
  return phone;
};

// Formatear precio
export const formatPrice = (price) => {
  if (!price && price !== 0) return '$0.00';
  
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN'
  }).format(price);
};

// Formatear fecha
export const formatDate = (date) => {
  if (!date) return '';
  
  const d = new Date(date);
  return d.toLocaleDateString('es-MX', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

// Formatear fecha y hora
export const formatDateTime = (date) => {
  if (!date) return '';
  
  const d = new Date(date);
  return d.toLocaleString('es-MX', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

// Obtener edad desde fecha de nacimiento
export const getAge = (birthDate) => {
  if (!birthDate) return null;
  
  const today = new Date();
  const birth = new Date(birthDate);
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  
  return age;
};

// Validar archivo
export const validateFile = (file, options = {}) => {
  const {
    maxSize = 5 * 1024 * 1024, // 5MB por defecto
    allowedTypes = ['image/jpeg', 'image/png', 'image/gif'],
    maxWidth = null,
    maxHeight = null
  } = options;
  
  const errors = [];
  
  // Validar tamaño
  if (file.size > maxSize) {
    errors.push(`El archivo no puede ser mayor a ${Math.round(maxSize / 1024 / 1024)}MB`);
  }
  
  // Validar tipo
  if (!allowedTypes.includes(file.type)) {
    errors.push(`Solo se permiten archivos: ${allowedTypes.join(', ')}`);
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};
