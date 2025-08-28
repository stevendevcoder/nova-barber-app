import Appointment from '../models/Appointment';
import Service from '../models/Service';
import User from '../models/User';

class AppointmentController {
  constructor() {
    this.appointments = [];
    this.loadMockAppointments();
  }

  // Cargar citas de ejemplo
  loadMockAppointments() {
    const mockServices = [
      new Service({ id: 1, name: 'CORTE DE PELO', price: 25.00 }),
      new Service({ id: 2, name: 'CEJAS Y DISEÑO', price: 15.00 }),
      new Service({ id: 3, name: 'BARBA', price: 20.00 })
    ];

    const mockUsers = [
      new User({ id: 1, name: 'Juan Pérez', email: 'juan@example.com' }),
      new User({ id: 2, name: 'Carlos López', email: 'carlos@example.com' })
    ];

    this.appointments = [
      new Appointment({
        id: 1,
        userId: 1,
        serviceId: 1,
        date: new Date(Date.now() + 24 * 60 * 60 * 1000), // Mañana
        time: '10:00',
        status: 'confirmed',
        totalPrice: 25.00,
        user: mockUsers[0],
        service: mockServices[0]
      }),
      new Appointment({
        id: 2,
        userId: 2,
        serviceId: 3,
        date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // Pasado mañana
        time: '14:00',
        status: 'pending',
        totalPrice: 20.00,
        user: mockUsers[1],
        service: mockServices[2]
      })
    ];
  }

  // Crear nueva cita
  async createAppointment(appointmentData) {
    try {
      const appointment = new Appointment(appointmentData);
      const errors = appointment.validate();
      
      if (errors.length > 0) {
        throw new Error(errors.join(', '));
      }

      // Verificar disponibilidad
      const isAvailable = await this.checkAvailability(
        appointment.date,
        appointment.time,
        appointment.serviceId
      );

      if (!isAvailable) {
        throw new Error('Horario no disponible para este servicio');
      }

      appointment.id = Date.now(); // ID temporal
      appointment.status = 'pending';
      this.appointments.push(appointment);

      return {
        success: true,
        appointment: appointment.toJSON(),
        message: 'Cita creada exitosamente'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Obtener todas las citas (admin) o citas del usuario
  async getAppointments(userId = null, isAdmin = false) {
    try {
      let filteredAppointments;
      
      if (isAdmin) {
        filteredAppointments = this.appointments;
      } else if (userId) {
        filteredAppointments = this.appointments.filter(
          apt => apt.userId === userId
        );
      } else {
        throw new Error('Se requiere ID de usuario o permisos de administrador');
      }

      return {
        success: true,
        appointments: filteredAppointments.map(apt => apt.toJSON()),
        message: 'Citas obtenidas exitosamente'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Obtener cita por ID
  async getAppointmentById(id) {
    try {
      const appointment = this.appointments.find(apt => apt.id === parseInt(id));
      
      if (!appointment) {
        throw new Error('Cita no encontrada');
      }

      return {
        success: true,
        appointment: appointment.toJSON(),
        message: 'Cita obtenida exitosamente'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Actualizar cita
  async updateAppointment(id, updateData) {
    try {
      const appointmentIndex = this.appointments.findIndex(
        apt => apt.id === parseInt(id)
      );
      
      if (appointmentIndex === -1) {
        throw new Error('Cita no encontrada');
      }

      const updatedAppointment = new Appointment({
        ...this.appointments[appointmentIndex],
        ...updateData,
        id: parseInt(id),
        updatedAt: new Date()
      });

      // Si se cambia fecha/hora, verificar disponibilidad
      if (updateData.date || updateData.time) {
        const isAvailable = await this.checkAvailability(
          updatedAppointment.date,
          updatedAppointment.time,
          updatedAppointment.serviceId,
          parseInt(id) // Excluir la cita actual
        );

        if (!isAvailable) {
          throw new Error('Horario no disponible para este servicio');
        }
      }

      this.appointments[appointmentIndex] = updatedAppointment;

      return {
        success: true,
        appointment: updatedAppointment.toJSON(),
        message: 'Cita actualizada exitosamente'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Cambiar estado de cita (admin)
  async updateAppointmentStatus(id, status) {
    try {
      const appointmentIndex = this.appointments.findIndex(
        apt => apt.id === parseInt(id)
      );
      
      if (appointmentIndex === -1) {
        throw new Error('Cita no encontrada');
      }

      const validStatuses = ['pending', 'confirmed', 'cancelled', 'completed'];
      if (!validStatuses.includes(status)) {
        throw new Error('Estado no válido');
      }

      this.appointments[appointmentIndex].status = status;
      this.appointments[appointmentIndex].updatedAt = new Date();

      return {
        success: true,
        appointment: this.appointments[appointmentIndex].toJSON(),
        message: `Estado de cita actualizado a ${status}`
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Cancelar cita
  async cancelAppointment(id, userId, isAdmin = false) {
    try {
      const appointmentIndex = this.appointments.findIndex(
        apt => apt.id === parseInt(id)
      );
      
      if (appointmentIndex === -1) {
        throw new Error('Cita no encontrada');
      }

      const appointment = this.appointments[appointmentIndex];
      
      // Verificar permisos
      if (!isAdmin && appointment.userId !== userId) {
        throw new Error('No tienes permisos para cancelar esta cita');
      }

      // Verificar si se puede cancelar
      if (!appointment.canBeCancelled()) {
        throw new Error('No se puede cancelar esta cita (menos de 24h de anticipación)');
      }

      appointment.status = 'cancelled';
      appointment.updatedAt = new Date();

      return {
        success: true,
        message: 'Cita cancelada exitosamente'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Verificar disponibilidad de horario
  async checkAvailability(date, time, serviceId, excludeAppointmentId = null) {
    try {
      const targetDate = new Date(date);
      const targetTime = time;
      
      // Filtrar citas en la misma fecha y hora
      const conflictingAppointments = this.appointments.filter(apt => {
        if (excludeAppointmentId && apt.id === excludeAppointmentId) {
          return false;
        }
        
        const aptDate = new Date(apt.date);
        return (
          aptDate.toDateString() === targetDate.toDateString() &&
          apt.time === targetTime &&
          apt.status !== 'cancelled'
        );
      });

      // Si no hay conflictos, el horario está disponible
      return conflictingAppointments.length === 0;
    } catch (error) {
      return false;
    }
  }

  // Obtener horarios disponibles para una fecha
  async getAvailableTimes(date, serviceId) {
    try {
      const workingHours = [
        '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
        '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
        '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'
      ];

      const availableTimes = [];
      
      for (const time of workingHours) {
        const isAvailable = await this.checkAvailability(date, time, serviceId);
        if (isAvailable) {
          availableTimes.push(time);
        }
      }

      return {
        success: true,
        availableTimes,
        message: 'Horarios disponibles obtenidos exitosamente'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Obtener estadísticas de citas (admin)
  async getAppointmentStats() {
    try {
      const total = this.appointments.length;
      const pending = this.appointments.filter(apt => apt.status === 'pending').length;
      const confirmed = this.appointments.filter(apt => apt.status === 'confirmed').length;
      const completed = this.appointments.filter(apt => apt.status === 'completed').length;
      const cancelled = this.appointments.filter(apt => apt.status === 'cancelled').length;

      return {
        success: true,
        stats: {
          total,
          pending,
          confirmed,
          completed,
          cancelled
        },
        message: 'Estadísticas obtenidas exitosamente'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
}

export default new AppointmentController();
