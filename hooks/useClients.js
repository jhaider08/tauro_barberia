import { useState, useEffect, useCallback } from 'react';
import { clientService } from '../services/database';

export const useClients = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchClients = useCallback(async () => {
    try {
      setLoading(true);
      const data = await clientService.getAll();
      setClients(data || []);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchClients();
  }, [fetchClients]);

  const addClient = async (client) => {
    try {
      const newClient = await clientService.create(client);
      setClients(prev => [...prev, newClient]);
      return newClient;
    } catch (err) {
      throw err;
    }
  };

  const updateClient = async (id, client) => {
    try {
      const updated = await clientService.update(id, client);
      setClients(prev => prev.map(c => c.id === id ? updated : c));
      return updated;
    } catch (err) {
      throw err;
    }
  };

  const removeClient = async (id) => {
    try {
      await clientService.delete(id);
      setClients(prev => prev.filter(c => c.id !== id));
    } catch (err) {
      throw err;
    }
  };

  return {
    clients,
    loading,
    error,
    refresh: fetchClients,
    addClient,
    updateClient,
    removeClient
  };
};