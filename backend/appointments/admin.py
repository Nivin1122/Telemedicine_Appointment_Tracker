from django.contrib import admin
from .models import Appointment

# Register your models here.


@admin.register(Appointment)
class AppointmentAdmin(admin.ModelAdmin):
    list_display = ['patient_name', 'doctor_name', 'scheduled_time', 'status', 'created_at']
    list_filter = ['status', 'created_at']
    search_fields = ['patient_name', 'doctor_name']
    ordering = ['-created_at']