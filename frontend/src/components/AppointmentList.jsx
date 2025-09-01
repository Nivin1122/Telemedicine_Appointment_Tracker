import React from 'react';
import AppointmentCard from './AppointmentCard';

const AppointmentList = ({ appointments, onConfirm, loading }) => {
  if (loading) {
    return (
      <div>
        <h2>Appointments List</h2>
        <div>
          <div>
            
            <span>Loading appointments...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div>
        <h2>Appointments List</h2>
        <div>
          Total: {appointments.length} appointment{appointments.length !== 1 ? 's' : ''}
        </div>
      </div>

      {appointments.length === 0 ? (
        <div>
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a2 2 0 012-2h4a2 2 0 012 2v4m-6 4v10a2 2 0 002 2h4a2 2 0 002-2V11m-6 0V9a2 2 0 012-2h4a2 2 0 012 2v2" />
          </svg>
          <h3>No appointments</h3>
          <p>
            Get started by booking your first appointment above.
          </p>
        </div>
      ) : (
        <div>
          {appointments.map((appointment) => (
            <AppointmentCard
              key={appointment.id}
              appointment={appointment}
              onConfirm={onConfirm}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default AppointmentList;