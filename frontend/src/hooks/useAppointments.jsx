import { useState, useEffect } from 'react';
import { appointmentService } from '../services/appointmentService';

export const useAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');


  const fetchAppointments = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await appointmentService.getAllAppointments();
      setAppointments(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };


  const createAppointment = async (appointmentData) => {
    try {
      const newAppointment = await appointmentService.createAppointment(appointmentData);
      setAppointments(prev => [newAppointment, ...prev]);
      return newAppointment;
    } catch (err) {
      throw err;
    }
  };



  const confirmAppointment = async (appointmentId) => {
    try {
      const updatedAppointment = await appointmentService.updateAppointmentStatus(appointmentId, 'Confirmed');
      setAppointments(prev => 
        prev.map(apt => apt.id === appointmentId ? updatedAppointment : apt)
      );
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };



  const clearError = () => setError('');


  useEffect(() => {
    fetchAppointments();
  }, []);

  return {
    appointments,
    loading,
    error,
    createAppointment,
    confirmAppointment,
    fetchAppointments,
    clearError
  };
};