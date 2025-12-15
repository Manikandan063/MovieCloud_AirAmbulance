import { Patient } from '@/types';
import { apiClient } from './apiClient';

export const PatientsService = {
  async list(): Promise<Patient[]> {
    const response = await apiClient.get('/api/patients');
    return response.map((p: any) => ({
      ...p,
      id: p.id || p._id
    }));
  },

  async create(patient: Partial<Patient>): Promise<Patient> {
    const response = await apiClient.post('/api/patients', patient);
    return {
      ...response,
      id: response.id || response._id
    };
  },

  async update(id: string, patient: Partial<Patient>): Promise<void> {
    await apiClient.put(`/api/patients/${id}`, patient);
  },

  async remove(id: string): Promise<void> {
    await apiClient.del(`/api/patients/${id}`);
  }
};
