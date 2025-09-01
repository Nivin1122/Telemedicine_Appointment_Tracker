from django.db import models
from django.utils import timezone

# Create your models here.

class Appointment(models.Model):
    patient_name = models.CharField(max_length=255)
    doctor_name = models.CharField(max_length=255)
    scheduled_time = models.DateTimeField()
    status = models.CharField(
        max_length=20,
        choices=[('Requested', 'Requested'), ('Confirmed', 'Confirmed')],
        default='Requested'
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.patient_name} with {self.doctor_name} at {self.scheduled_time}"