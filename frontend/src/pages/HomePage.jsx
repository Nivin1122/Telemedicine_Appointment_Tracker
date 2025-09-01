import React from 'react';
import { Link } from 'react-router-dom';
import AppointmentForm from '../components/AppointmentForm';
import { useAppointments } from '../hooks/useAppointments';
import ErrorMessage from '../components/ErrorMessage';

const HomePage = () => {
    const {
        loading, 
        error, 
        createAppointment,
        clearError 
      } = useAppointments();
  return (
    <div>
        <div className="text-center mt-20">
        <h1 className="text-3xl font-bold text-blue-600 mb-4">Welcome to Telemedicine</h1>
        <p className="mb-6">Navigate to book or view appointments:</p>
        <div className="space-x-4">
            {/* <Link to="/book" className="px-4 py-2 bg-blue-500 text-white rounded">
            Book Appointment
            </Link> */}
            <Link to="admin/appointments" className="px-4 py-2 bg-green-500 text-white rounded">
            View Appointments
            </Link>
        </div>
        
        </div>
        <AppointmentForm 
            onAppointmentCreate={createAppointment}
            loading={loading}
        />

        <ErrorMessage message={error} onDismiss={clearError} />
    </div>
  );
};

export default HomePage;
