import React from 'react'
import { useAppointments } from '../hooks/useAppointments';
import AppointmentList from '../components/AppointmentList';
import ErrorMessage from '../components/ErrorMessage';
import { Link } from 'react-router-dom';

const Appointments = () => {
    const { 
        appointments,
        loading, 
        error, 
        confirmAppointment, 
        clearError 
    } = useAppointments();
  return (
    <div>
        <AppointmentList 
          appointments={appointments}
          onConfirm={confirmAppointment}
          loading={loading}
        />

        <Link to="/" className="px-4 py-2 bg-green-500 text-white rounded">
            Book appointments
            </Link>
        <ErrorMessage message={error} onDismiss={clearError} />
    </div>
  )
}

export default Appointments