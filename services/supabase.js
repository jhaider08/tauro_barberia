import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://lbrzijkxvmhaymienejj.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imxicnppamt4dm1oYXltaWVuZWpqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg1ODM4MzcsImV4cCI6MjA5NDE1OTgzN30.kVQuU6zgt9M34_FCJqEvW4tYPUt_YoL33vX4fp5hrNg';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

export const TABLES = {
  BARBERS: 'barberos',
  SCHEDULES: 'horarios',
  BOOKINGS: 'citas',
  CHAIRS: 'sillas',
  CLIENTS: 'clientes',
  ADMINS: 'admins',
  SERVICES: 'services',
  PRICES: 'prices'
};