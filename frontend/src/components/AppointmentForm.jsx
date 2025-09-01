import React, { useState } from 'react';

const AppointmentForm = ({ onAppointmentCreate, loading: parentLoading }) => {
  const [formData, setFormData] = useState({
    patient_name: '',
    doctor_name: '',
    scheduled_time: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (error) setError('');
  };

  const validateForm = () => {
    if (!formData.patient_name.trim()) {
      setError('Patient name is required');
      return false;
    }
    if (!formData.doctor_name.trim()) {
      setError('Doctor name is required');
      return false;
    }
    if (!formData.scheduled_time) {
      setError('Scheduled time is required');
      return false;
    }
    const scheduledDate = new Date(formData.scheduled_time);
    const now = new Date();
    if (scheduledDate <= now) {
      setError('Scheduled time must be in the future');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true);
    setError('');

    try {
      await onAppointmentCreate(formData);
      setFormData({
        patient_name: '',
        doctor_name: '',
        scheduled_time: ''
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const isFormDisabled = loading || parentLoading;

  return (
    <div>
      <h2>Book New Appointment</h2>
      <div>
        <div>
          <div>
            <label htmlFor="patient_name">Patient Name *</label>
            <input
              type="text"
              id="patient_name"
              name="patient_name"
              value={formData.patient_name}
              onChange={handleInputChange}
              placeholder="Enter patient name"
              disabled={isFormDisabled}
              required
            />
          </div>
          <div>
            <label htmlFor="doctor_name">Doctor Name *</label>
            <input
              type="text"
              id="doctor_name"
              name="doctor_name"
              value={formData.doctor_name}
              onChange={handleInputChange}
              placeholder="Enter doctor name"
              disabled={isFormDisabled}
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="scheduled_time">Scheduled Time *</label>
          <input
            type="datetime-local"
            id="scheduled_time"
            name="scheduled_time"
            value={formData.scheduled_time}
            onChange={handleInputChange}
            disabled={isFormDisabled}
            required
            min={new Date().toISOString().slice(0, 16)}
          />
        </div>

        {error && (
          <div>
            <p>{error}</p>
          </div>
        )}

        <button type="submit" onClick={handleSubmit} disabled={isFormDisabled}>
          {loading ? 'Booking...' : 'Book Appointment'}
        </button>
      </div>
    </div>
  );
};

export default AppointmentForm;