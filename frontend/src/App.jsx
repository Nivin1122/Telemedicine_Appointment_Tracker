import React from 'react';
import AppointmentForm from './components/AppointmentForm';
import AppointmentList from './components/AppointmentList';
import ErrorMessage from './components/ErrorMessage';
import { useAppointments } from './hooks/useAppointments';

const App = () => {
  const { 
    appointments,
    loading, 
    error, 
    createAppointment, 
    confirmAppointment, 
    clearError 
  } = useAppointments();

  return (
    <div className="min-h-screen bg-gray-100 py-6">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
     
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-blue-600 mb-2">
            Telemedicine Appointment System
          </h1>
          <p className="text-gray-600">
            Book and manage your medical appointments easily
          </p>
        </div>
        
      </div>
    </div>
  );
};

export default App;