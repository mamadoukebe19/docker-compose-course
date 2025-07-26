import React, { useState, useEffect } from 'react';
import { Container, Typography, Button, Dialog, DialogTitle, DialogContent, TextField, DialogActions, Card, CardContent, Grid, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import { toast } from 'react-toastify';
import { appointmentsAPI } from '../services/api';

function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [newAppointment, setNewAppointment] = useState({
    doctor_id: '',
    appointment_date: '',
    notes: ''
  });

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
    loadAppointments();
    loadDoctors();
  }, []);

  const loadAppointments = async () => {
    try {
      const response = await appointmentsAPI.getAppointments();
      setAppointments(response.data);
    } catch (error) {
      toast.error('Erreur lors du chargement des rendez-vous');
    }
  };

  const loadDoctors = async () => {
    try {
      const response = await appointmentsAPI.getDoctors();
      setDoctors(response.data);
    } catch (error) {
      toast.error('Erreur lors du chargement des médecins');
    }
  };

  const handleSubmit = async () => {
    try {
      await appointmentsAPI.createAppointment(newAppointment);
      toast.success('Rendez-vous créé avec succès');
      setOpen(false);
      setNewAppointment({ doctor_id: '', appointment_date: '', notes: '' });
      loadAppointments();
    } catch (error) {
      toast.error('Erreur lors de la création du rendez-vous');
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Rendez-vous
      </Typography>
      
      {user?.role === 'patient' && (
        <Button 
          variant="contained" 
          onClick={() => setOpen(true)}
          sx={{ mb: 3 }}
        >
          Prendre un rendez-vous
        </Button>
      )}

      <Grid container spacing={3}>
        {appointments.map((appointment) => (
          <Grid item xs={12} md={6} key={appointment.id}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {user?.role === 'patient' ? `Dr. ${appointment.doctor_name}` : appointment.patient_name}
                </Typography>
                <Typography color="text.secondary">
                  Date: {new Date(appointment.appointment_date).toLocaleString('fr-FR')}
                </Typography>
                <Typography color="text.secondary">
                  Statut: {appointment.status}
                </Typography>
                {appointment.notes && (
                  <Typography variant="body2" sx={{ mt: 1 }}>
                    Notes: {appointment.notes}
                  </Typography>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Nouveau rendez-vous</DialogTitle>
        <DialogContent>
          <FormControl fullWidth margin="normal">
            <InputLabel>Médecin</InputLabel>
            <Select
              value={newAppointment.doctor_id}
              onChange={(e) => setNewAppointment({ ...newAppointment, doctor_id: e.target.value })}
            >
              {doctors.map((doctor) => (
                <MenuItem key={doctor.id} value={doctor.id}>
                  Dr. {doctor.name} - {doctor.speciality}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <TextField
            fullWidth
            label="Date et heure"
            type="datetime-local"
            value={newAppointment.appointment_date}
            onChange={(e) => setNewAppointment({ ...newAppointment, appointment_date: e.target.value })}
            margin="normal"
            InputLabelProps={{ shrink: true }}
          />
          <TextField
            fullWidth
            label="Notes (optionnel)"
            multiline
            rows={3}
            value={newAppointment.notes}
            onChange={(e) => setNewAppointment({ ...newAppointment, notes: e.target.value })}
            margin="normal"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Annuler</Button>
          <Button onClick={handleSubmit} variant="contained">Créer</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}

export default Appointments;