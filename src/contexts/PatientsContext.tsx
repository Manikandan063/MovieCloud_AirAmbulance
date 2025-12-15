import React, { createContext, useContext, useEffect, useState } from 'react';
import { Patient } from '@/types';
import { PatientsService } from '@/services/patients.service';

type PatientsContextType = {
  patients: Patient[];
  addPatient: (p: Partial<Patient>) => Promise<Patient>;
  removePatient: (id: string) => Promise<void>;
  updatePatient: (id: string, p: Partial<Patient>) => Promise<void>;
  getPatientById: (id: string) => Patient | undefined;
};

const PatientsContext = createContext<PatientsContextType | undefined>(undefined);

import { useAuth } from './AuthContext';

// ... (keep the existing context definition and provider skeleton)

export const PatientsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const data = await PatientsService.list();
        setPatients(data);
      } catch (error) {
        console.error("Failed to fetch patients", error);
      }
    };

    if (isAuthenticated) {
      fetchPatients();
    }
  }, [isAuthenticated]);

  const addPatient = async (p: Partial<Patient>) => {
    try {
      const newPatient = await PatientsService.create(p);
      setPatients(prev => [newPatient, ...prev]);
      return newPatient;
    } catch (error) {
      console.error("Failed to add patient", error);
      throw error;
    }
  };

  const removePatient = async (id: string) => {
    try {
      await PatientsService.remove(id);
      setPatients(prev => prev.filter(p => p.id !== id));
    } catch (error) {
      console.error("Failed to remove patient", error);
      throw error;
    }
  };

  const updatePatient = async (id: string, p: Partial<Patient>) => {
    try {
      await PatientsService.update(id, p);
      // Re-fetch or manually update local state. 
      // Since update returns void, we might want to re-fetch or assume success and merge.
      // For now, let's re-fetch the single patient or merge the partial update.
      // Merging partial update is safer for UI responsiveness:
      setPatients(prev => prev.map(x => x.id === id ? { ...x, ...p } : x));
    } catch (error) {
      console.error("Failed to update patient", error);
      throw error;
    }
  };

  const getPatientById = (id: string) => patients.find(p => p.id === id);


  return (
    <PatientsContext.Provider value={{ patients, addPatient, removePatient, updatePatient, getPatientById }}>
      {children}
    </PatientsContext.Provider>
  );
};

export const usePatients = () => {
  const ctx = useContext(PatientsContext);
  if (!ctx) throw new Error('usePatients must be used within PatientsProvider');
  return ctx;
};

export default PatientsContext;