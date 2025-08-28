# Nova Barber Club 🪒

Una plataforma web moderna para gestión de servicios de barbería, desarrollada con React y arquitectura MVC.

## 🎯 Características Principales

- **Sistema de Autenticación**: Registro, login y gestión de sesiones
- **Gestión de Servicios**: Catálogo de servicios con precios y descripciones
- **Sistema de Citas**: Agendamiento inteligente con verificación de disponibilidad
- **Panel de Administración**: CRUD completo para usuarios, servicios y citas
- **Diseño Responsivo**: Interfaz moderna con colores oscuros y acentos dorados
- **Formulario de Contacto**: Sistema de comunicación con la barbería
- **Integración de Mapas**: Ubicación de la barbería (en desarrollo)

## 🏗️ Arquitectura del Proyecto

### Patrón MVC (Model-View-Controller)

```
src/
├── models/           # Modelos de datos
│   ├── User.js      # Usuario del sistema
│   ├── Service.js   # Servicios de la barbería
│   └── Appointment.js # Citas agendadas
├── controllers/      # Lógica de negocio
│   ├── AuthController.js      # Autenticación y usuarios
│   ├── ServiceController.js   # Gestión de servicios
│   └── AppointmentController.js # Gestión de citas
├── views/            # Componentes de vista
│   ├── Services.jsx # Página de servicios
│   └── Contact.jsx  # Página de contacto
├── components/       # Componentes reutilizables
├── services/         # Servicios de API
├── utils/            # Utilidades y validaciones
└── styles/           # Estilos CSS
```

## 🚀 Tecnologías Utilizadas

- **Frontend**: React 17, React Router v5
- **Estilos**: CSS3, Bootstrap 5
- **Arquitectura**: MVC Pattern
- **Estado**: React Hooks (useState, useEffect)
- **Validaciones**: Sistema personalizado de validación
- **Almacenamiento**: LocalStorage para sesiones

## 📋 Requisitos del Sistema

- Node.js 14+ 
- npm 6+
- Navegador web moderno

## 🛠️ Instalación y Configuración

1. **Clonar el repositorio**
   ```bash
   git clone [url-del-repositorio]
   cd nova-barber-club
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Ejecutar en modo desarrollo**
   ```bash
   npm start
   ```

4. **Construir para producción**
   ```bash
   npm run build
   ```

## 🎨 Diseño y Estilo

### Paleta de Colores
- **Fondo Principal**: Negro (#000000)
- **Fondo Secundario**: Marrón Oscuro (#8B4513)
- **Acentos**: Dorado (#D4AF37, #FFD700)
- **Texto**: Blanco (#FFFFFF), Beige (#F5F5DC)

### Características de Diseño
- Estilo elegante y sofisticado
- Tipografía clara y legible
- Botones grandes y llamativos
- Efectos hover y transiciones suaves
- Diseño completamente responsivo

## 🔐 Funcionalidades de Seguridad

- **Autenticación JWT**: Tokens seguros para sesiones
- **Validación de Formularios**: Sanitización de entradas
- **Rutas Protegidas**: Acceso controlado a funcionalidades
- **Roles de Usuario**: Cliente y Administrador
- **Validación de Permisos**: Verificación de roles para acciones críticas

## 📱 Páginas del Sistema

### Páginas Públicas
- **Home**: Página principal con información general
- **Servicios**: Catálogo de servicios disponibles
- **Contacto**: Formulario de contacto
- **Ubicación**: Mapa y dirección de la barbería

### Páginas Protegidas
- **Agendar Cita**: Sistema de reservas
- **Mi Perfil**: Gestión de información personal
- **Mis Citas**: Historial de citas del usuario

### Panel de Administración
- **Dashboard**: Estadísticas generales
- **Gestión de Usuarios**: CRUD de clientes
- **Gestión de Servicios**: CRUD de servicios
- **Gestión de Citas**: Aprobación y modificación de citas

## 🔄 Flujo de Usuario

1. **Registro/Login**: Usuario se autentica en el sistema
2. **Explorar Servicios**: Navega por el catálogo de servicios
3. **Agendar Cita**: Selecciona servicio, fecha y hora
4. **Confirmación**: Recibe confirmación de la cita
5. **Gestión**: Puede modificar o cancelar citas

## 📊 Estructura de Datos

### Usuario
- ID, nombre, email, teléfono, rol
- Fechas de creación y actualización

### Servicio
- ID, nombre, descripción, precio, duración
- Categoría, estado activo, imagen

### Cita
- ID, usuario, servicio, fecha, hora
- Estado, notas, precio total

## 🚧 Funcionalidades en Desarrollo

- [ ] Integración con Google Maps
- [ ] Sistema de notificaciones por email
- [ ] Panel de administración completo
- [ ] Sistema de pagos en línea
- [ ] Galería de trabajos realizados
- [ ] Sistema de reseñas y calificaciones

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia ISC. Ver el archivo `LICENSE` para más detalles.

## 👨‍💻 Autor

**Nova Barber Club Team**
- Desarrollado con ❤️ para la comunidad de barberos

## 📞 Soporte

Para soporte técnico o consultas:
- Email: soporte@novabarberclub.com
- Teléfono: (555) 123-4567
- Horarios: Lunes a Sábado 9:00 AM - 6:00 PM

---

**Nova Barber Club** - Transformando la experiencia de la barbería tradicional 🪒✨