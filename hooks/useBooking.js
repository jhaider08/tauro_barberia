import { useState, useCallback } from 'react';
import { bookingService } from '../services/database';

export const useBooking = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const createBooking = useCallback(async (bookingData) => {
    try {
      setLoading(true);
      setError(null);

      const {
        barbero_id,
        fecha,
        hora_inicio,
        hora_fin,
        cliente_nombre,
        cliente_contacto
      } = bookingData;

      if (!cliente_nombre || cliente_nombre.trim() === '') {
        throw new Error('El nombre del cliente es obligatorio');
      }

      if (!barbero_id || !fecha || !hora_inicio || !hora_fin) {
        throw new Error('Faltan datos requeridos para la cita');
      }

      let isAvailable = true;
      try {
        isAvailable = await bookingService.checkAvailability(
          barbero_id,
          fecha,
          hora_inicio,
          hora_fin
        );
      } catch (e) {
        // Si falla la verificación, permitir la cita
        isAvailable = true;
      }

      if (!isAvailable) {
        throw new Error('El horario seleccionado ya no está disponible');
      }

      let booking;
      booking = await bookingService.create({
        barbero_id,
        fecha,
        hora_inicio,
        hora_fin,
        cliente_nombre: cliente_nombre.trim(),
        cliente_contacto: cliente_contacto?.trim() || '',
        estado: 'confirmada'
      });

      return booking;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getBookings = useCallback(async (filters = {}) => {
    try {
      setLoading(true);
      const bookings = await bookingService.getAll(filters);
      return bookings;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const cancelBooking = useCallback(async (id) => {
    try {
      setLoading(true);
      const updated = await bookingService.updateStatus(id, 'cancelada');
      return updated;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const completeBooking = useCallback(async (id) => {
    try {
      setLoading(true);
      const updated = await bookingService.updateStatus(id, 'completada');
      return updated;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading,
    error,
    createBooking,
    getBookings,
    cancelBooking,
    completeBooking
  };
};