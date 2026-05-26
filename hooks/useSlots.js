import { useState, useEffect, useCallback } from 'react';
import { scheduleService, bookingService } from '../services/database';

export const useSlots = (barberoId, fecha) => {
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const generateTimeSlots = useCallback(async () => {
    if (!barberoId || !fecha) {
      setSlots([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      let schedules = [];
      try {
        schedules = await scheduleService.getByBarber(barberoId) || [];
      } catch (e) {
        schedules = [];
      }
      
      if (!schedules || schedules.length === 0) {
        setSlots([]);
        setError('No hay horarios configurados');
        setLoading(false);
        return;
      }

      const [year, month, day] = fecha.split('-').map(Number);
      const fechaObj = new Date(year, month - 1, day);
      const diaSemana = fechaObj.getDay();
      
      const schedule = schedules.find(s => s.dia_semana === diaSemana);
      
      if (!schedule) {
        setSlots([]);
        setError('No hay horario para este día');
        setLoading(false);
        return;
      }

      let bookings = [];
      try {
        bookings = await bookingService.getAll({ barberoId, fecha }) || [];
      } catch (e) {
        bookings = [];
      }
      
      const occupiedSlots = bookings.map(b => {
        const s = b.hora_inicio.substring(0, 5).split(':').map(Number);
        const e = b.hora_fin.substring(0, 5).split(':').map(Number);
        return { start: s[0] * 60 + s[1], end: e[0] * 60 + e[1] };
      });

      const allSlots = [];
      const [startHour, startMin] = schedule.hora_inicio.substring(0, 5).split(':').map(Number);
      const endMinutes = (schedule.hora_fin.substring(0, 5).split(':').map(Number).reduce((a, b) => a * 60 + b));
      
      let currentMinutes = startHour * 60 + startMin;
      
      while (currentMinutes < endMinutes) {
        const h = Math.floor(currentMinutes / 60);
        const m = currentMinutes % 60;
        const timeString = `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
        
        const isOccupied = occupiedSlots.some(slot => 
          currentMinutes >= slot.start && currentMinutes < slot.end
        );
        
        allSlots.push({
          time: timeString,
          disponible: !isOccupied
        });
        
        currentMinutes += schedule.duracion_slot;
      }
      
      setSlots(allSlots);
      setError(null);
    } catch (err) {
      console.log('Error generating slots:', err.message);
      // Mock horarios en caso de error
      const mockSlots = [];
      for (let h = 9; h < 18; h++) {
        mockSlots.push({ time: `${h.toString().padStart(2, '0')}:00`, disponible: true });
      }
      setSlots(mockSlots);
    } finally {
      setLoading(false);
    }
  }, [barberoId, fecha]);

  useEffect(() => {
    generateTimeSlots();
  }, [generateTimeSlots]);

  return { slots, loading, error, refresh: generateTimeSlots };
};