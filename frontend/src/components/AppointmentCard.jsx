import React, { useState } from 'react';

const AppointmentCard = ({ appointment, onConfirm }) => {
  const [loading, setLoading] = useState(false);

  const formatDateTime = (dateTimeString) => {
    const date = new Date(dateTimeString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const handleConfirm = async () => {
    setLoading(true);
    try {
      await onConfirm(appointment.id);
    } catch (error) {
      console.error('Error confirming appointment:', error);
    } finally {
      setLoading(false);
    }
  };

  const isScheduledTimePassed = () => {
    const scheduledDate = new Date(appointment.scheduled_time);
    const now = new Date();
    return scheduledDate < now;
  };

  return (
    <div>
      <div>
        <div>
          <div>
            <div>
              <span>Patient:</span>
              <p>{appointment.patient_name}</p>
            </div>
            <div>
              <span>Doctor:</span>
              <p>{appointment.doctor_name}</p>
            </div>
            <div>
              <span>Scheduled:</span>
              <p>
                {formatDateTime(appointment.scheduled_time)}
                {isScheduledTimePassed() && (
                  <span>(Past)</span>
                )}
              </p>
            </div>
          </div>
          
          <div>
            Created: {formatDateTime(appointment.created_at)}
          </div>
        </div>
        
        <div>
          <br />

          
          <span>{appointment.status}</span>
          
          
          {appointment.status === 'Requested' && (
            <button onClick={handleConfirm} disabled={loading}>
              {loading ? 'Confirming...' : 'Confirm'}
            </button>
          )}
        </div>

        <br />
      </div>
    </div>
  );
};

export default AppointmentCard;