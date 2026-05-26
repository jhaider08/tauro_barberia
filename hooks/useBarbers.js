import { useState, useEffect, useCallback } from 'react';
import { barberService, scheduleService, bookingService } from '../services/database';

export const useBarbers = () => {
  const [barbers, setBarbers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBarbers = useCallback(async () => {
    try {
      setLoading(true);
      const data = await barberService.getAll();
      setBarbers(data || []);
      setError(null);
    } catch (err) {
      setBarbers([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBarbers();
  }, [fetchBarbers]);

  const addBarber = async (barber) => {
    try {
      const newBarber = await barberService.create(barber);
      await scheduleService.createDefaultSchedules(newBarber.id);
      setBarbers(prev => [...prev, newBarber]);
      return newBarber;
    } catch (err) {
      throw err;
    }
  };

  const updateBarber = async (id, barber) => {
    try {
      const updated = await barberService.update(id, barber);
      setBarbers(prev => prev.map(b => b.id === id ? updated : b));
      return updated;
    } catch (err) {
      throw err;
    }
  };

  const toggleBarberActive = async (id, activo) => {
    try {
      const updated = await barberService.toggleActive(id, activo);
      setBarbers(prev => prev.map(b => b.id === id ? updated : b));
      return updated;
    } catch (err) {
      throw err;
    }
  };

  const removeBarber = async (id) => {
    try {
      await scheduleService.deleteByBarber(id).catch(() => {});
      await bookingService.deleteByBarber(id).catch(() => {});
      await barberService.delete(id);
      setBarbers(prev => prev.filter(b => b.id !== id));
    } catch (err) {
      console.error('Error deleting barber:', err.message);
      throw err;
    }
  };

  return {
    barbers,
    loading,
    error,
    refresh: fetchBarbers,
    addBarber,
    updateBarber,
    toggleBarberActive,
    removeBarber
  };
};