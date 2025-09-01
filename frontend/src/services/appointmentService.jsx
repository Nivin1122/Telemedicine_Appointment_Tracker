const API_BASE_URL = 'http://localhost:8000/api';

export const appointmentService = {
  // Fetch all appointments
  getAllAppointments: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/appointments/`);
      if (!response.ok) throw new Error('Failed to fetch appointments');
      return await response.json();
    } catch (error) {
      throw new Error('Error fetching appointments: ' + error.message);
    }
  },

  // Create new appointment
  createAppointment: async (appointmentData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/appointments/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(appointmentData),
      });
      
      if (!response.ok) throw new Error('Failed to create appointment');
      return await response.json();
    } catch (error) {
      throw new Error('Error creating appointment: ' + error.message);
    }
  },

  // Update appointment status
  updateAppointmentStatus: async (appointmentId, status) => {
    try {
      const response = await fetch(`${API_BASE_URL}/appointments/${appointmentId}/`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });
      
      if (!response.ok) throw new Error('Failed to update appointment');
      return await response.json();
    } catch (error) {
      throw new Error('Error updating appointment: ' + error.message);
    }
  }
};