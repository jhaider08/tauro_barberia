import { supabase, TABLES } from './supabase';

export const barberService = {
  async getAll() {
    const { data, error } = await supabase
      .from('barberos')
      .select('*')
      .order('nombre');
    if (error) throw error;
    return data || [];
  },

  async getById(id) {
    const { data, error } = await supabase
      .from(TABLES.BARBERS)
      .select('*')
      .eq('id', id)
      .single();
    if (error) throw error;
    return data;
  },

  async create(barber) {
    const { data, error } = await supabase
      .from(TABLES.BARBERS)
      .insert(barber)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async update(id, barber) {
    const { data, error } = await supabase
      .from(TABLES.BARBERS)
      .update(barber)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async toggleActive(id, activo) {
    const { data, error } = await supabase
      .from(TABLES.BARBERS)
      .update({ activo })
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async delete(id) {
    const { error } = await supabase
      .from(TABLES.BARBERS)
      .delete()
      .eq('id', id);
    if (error) throw error;
  }
};

export const scheduleService = {
  async getByBarber(barberoId) {
    const { data, error } = await supabase
      .from(TABLES.SCHEDULES)
      .select('*')
      .eq('barbero_id', barberoId)
      .order('dia_semana');
    if (error) throw error;
    return data;
  },

  async create(schedule) {
    const { data, error } = await supabase
      .from(TABLES.SCHEDULES)
      .insert(schedule)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async update(id, schedule) {
    const { data, error } = await supabase
      .from(TABLES.SCHEDULES)
      .update(schedule)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async delete(id) {
    const { data, error } = await supabase
      .from('horarios')
      .delete()
      .eq('id', id);
    if (error) {
      throw new Error(error.message);
    }
  },

  async deleteByBarber(barberoId) {
    const { error } = await supabase
      .from('horarios')
      .delete()
      .eq('barbero_id', barberoId);
    if (error) throw error;
  },

  async createDefaultSchedules(barberoId) {
    const defaultSchedules = [
      { barbero_id: barberoId, dia_semana: 1, hora_inicio: '09:00', hora_fin: '18:00', duracion_slot: 60 },
      { barbero_id: barberoId, dia_semana: 2, hora_inicio: '09:00', hora_fin: '18:00', duracion_slot: 60 },
      { barbero_id: barberoId, dia_semana: 3, hora_inicio: '09:00', hora_fin: '18:00', duracion_slot: 60 },
      { barbero_id: barberoId, dia_semana: 4, hora_inicio: '09:00', hora_fin: '18:00', duracion_slot: 60 },
      { barbero_id: barberoId, dia_semana: 5, hora_inicio: '09:00', hora_fin: '18:00', duracion_slot: 60 },
      { barbero_id: barberoId, dia_semana: 6, hora_inicio: '09:00', hora_fin: '14:00', duracion_slot: 60 },
    ];
    const { data, error } = await supabase
      .from(TABLES.SCHEDULES)
      .insert(defaultSchedules)
      .select();
    if (error) throw error;
    return data;
  }
};

export const bookingService = {
  async getAll(filters = {}) {
    let query = supabase
      .from(TABLES.BOOKINGS)
      .select('*')
      .order('fecha', { ascending: false });

    if (filters.barberoId) {
      query = query.eq('barbero_id', filters.barberoId);
    }
    if (filters.fecha) {
      query = query.eq('fecha', filters.fecha);
    }
    if (filters.estado) {
      query = query.eq('estado', filters.estado);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data || [];
  },

  async create(booking) {
    const { data, error } = await supabase
      .from('citas')
      .insert(booking)
      .select();
    if (error) throw error;
    return data?.[0] || data;
  },

  async checkAvailability(barberoId, fecha, horaInicio, horaFin) {
    const { data, error } = await supabase
      .from(TABLES.BOOKINGS)
      .select('*')
      .eq('barbero_id', barberoId)
      .eq('fecha', fecha)
      .eq('estado', 'confirmada');

    if (error) throw error;

    const hasConflict = data.some(booking => {
      const existingStart = booking.hora_inicio;
      const existingEnd = booking.hora_fin;
      return (horaInicio < existingEnd && horaFin > existingStart);
    });

    return !hasConflict;
  },

  async updateStatus(id, estado) {
    const { data, error } = await supabase
      .from(TABLES.BOOKINGS)
      .update({ estado })
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async delete(id) {
    const { error } = await supabase
      .from(TABLES.BOOKINGS)
      .delete()
      .eq('id', id);
    if (error) throw error;
  },

  async deleteByBarber(barberoId) {
    const { error } = await supabase
      .from(TABLES.BOOKINGS)
      .delete()
      .eq('barbero_id', barberoId);
    if (error) throw error;
  }
};

export const chairService = {
  async getAll() {
    const { data, error } = await supabase
      .from(TABLES.CHAIRS)
      .select('*')
      .order('nombre');
    if (error) throw error;
    return data;
  },

  async create(chair) {
    const { data, error } = await supabase
      .from(TABLES.CHAIRS)
      .insert(chair)
      .select()
      .single();
    if (error) throw error;
    return data;
  }
};

export const clientService = {
  async getAll() {
    const { data, error } = await supabase
      .from(TABLES.CLIENTS)
      .select('*')
      .order('nombre');
    if (error) throw error;
    return data;
  },

  async getById(id) {
    const { data, error } = await supabase
      .from(TABLES.CLIENTS)
      .select('*')
      .eq('id', id)
      .single();
    if (error) throw error;
    return data;
  },

  async create(client) {
    const { data, error } = await supabase
      .from(TABLES.CLIENTS)
      .insert(client)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async update(id, client) {
    const { data, error } = await supabase
      .from(TABLES.CLIENTS)
      .update(client)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async delete(id) {
    const { error } = await supabase
      .from(TABLES.CLIENTS)
      .delete()
      .eq('id', id);
    if (error) throw error;
  }
};

export const serviceService = {
  async getAllActive() {
    const { data, error } = await supabase
      .from(TABLES.SERVICES)
      .select(`
        *,
        prices:prices(*)
      `)
      .eq('is_active', true)
      .order('name');
    if (error) throw error;
    return data || [];
  },

  async getById(id) {
    const { data, error } = await supabase
      .from(TABLES.SERVICES)
      .select(`
        *,
        prices:prices(*)
      `)
      .eq('id', id)
      .single();
    if (error) throw error;
    return data;
  },

  async create(service) {
    const { data, error } = await supabase
      .from(TABLES.SERVICES)
      .insert(service)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async update(id, service) {
    const { data, error } = await supabase
      .from(TABLES.SERVICES)
      .update(service)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async delete(id) {
    const { error } = await supabase
      .from(TABLES.SERVICES)
      .delete()
      .eq('id', id);
    if (error) throw error;
  }
};

export const priceService = {
  async getByService(serviceId) {
    const { data, error } = await supabase
      .from(TABLES.PRICES)
      .select('*')
      .eq('service_id', serviceId)
      .eq('is_active', true)
      .order('created_at');
    if (error) throw error;
    return data || [];
  },

  async create(price) {
    const { data, error } = await supabase
      .from(TABLES.PRICES)
      .insert(price)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async update(id, price) {
    const { data, error } = await supabase
      .from(TABLES.PRICES)
      .update(price)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async delete(id) {
    const { error } = await supabase
      .from(TABLES.PRICES)
      .delete()
      .eq('id', id);
    if (error) throw error;
  }
};

export const adminService = {
  async login(username, password) {
    const { data, error } = await supabase
      .from('admins')
      .select('*')
      .eq('usuario', username);
    
    if (error) throw new Error('Error de conexión');
    if (!data || data.length === 0) throw new Error('Usuario no encontrado');
    
    const admin = data[0];
    if (admin.password !== password) throw new Error('Contraseña incorrecta');
    
    return admin;
  }
};