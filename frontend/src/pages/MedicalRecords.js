import React, { useState, useEffect } from 'react';
import { Container, Typography, Button, Dialog, DialogTitle, DialogContent, TextField, DialogActions, Card, CardContent, Grid, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import { toast } from 'react-toastify';
import { medicalRecordsAPI, appointmentsAPI } from '../services/api';

function MedicalRecords() {
  const [records, setRecords] = useState([]);
  const [patients, setPatients] = useState([]);
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [newRecord, setNewRecord] = useState({
    patient_name: '',
    diagnosis: '',
    prescription: '',
    notes: ''
  });

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
    loadMedicalRecords();
    loadPatients();
  }, []);

  const loadMedicalRecords = async () => {
    try {
      const response = await medicalRecordsAPI.getMedicalRecords();
      setRecords(response.data);
    } catch (error) {
      toast.error('Erreur lors du chargement des dossiers médicaux');
    }
  };

  const loadPatients = async () => {
    try {
      const response = await appointmentsAPI.getPatients();
      setPatients(response.data);
    } catch (error) {
      console.error('Erreur lors du chargement des patients:', error);
    }
  };

  const handleSubmit = async () => {
    try {
      await medicalRecordsAPI.createMedicalRecord(newRecord);
      toast.success('Dossier médical créé avec succès');
      setOpen(false);
      setNewRecord({ patient_name: '', diagnosis: '', prescription: '', notes: '' });
      loadMedicalRecords();
    } catch (error) {
      toast.error('Erreur lors de la création du dossier médical');
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Dossiers médicaux
      </Typography>
      
      {user?.role === 'doctor' && (
        <Button 
          variant="contained" 
          onClick={() => setOpen(true)}
          sx={{ mb: 3 }}
        >
          Créer un dossier médical
        </Button>
      )}

      <Grid container spacing={3}>
        {records.map((record) => (
          <Grid item xs={12} key={record.id}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {user?.role === 'patient' ? `Dr. ${record.doctor_name}` : record.patient_name}
                </Typography>
                <Typography color="text.secondary" gutterBottom>
                  Date: {new Date(record.created_at).toLocaleDateString('fr-FR')}
                </Typography>
                <Typography variant="body1" sx={{ mt: 2 }}>
                  <strong>Diagnostic:</strong> {record.diagnosis}
                </Typography>
                <Typography variant="body1" sx={{ mt: 1 }}>
                  <strong>Prescription:</strong> {record.prescription}
                </Typography>
                {record.notes && (
                  <Typography variant="body1" sx={{ mt: 1 }}>
                    <strong>Notes:</strong> {record.notes}
                  </Typography>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Nouveau dossier médical</DialogTitle>
        <DialogContent>
          <FormControl fullWidth margin="normal">
            <InputLabel>Sélectionner un patient</InputLabel>
            <Select
              value={newRecord.patient_name}
              onChange={(e) => setNewRecord({ ...newRecord, patient_name: e.target.value })}
              label="Sélectionner un patient"
            >
              {patients.map((patient) => (
                <MenuItem key={patient.id} value={patient.name}>
                  {patient.name} ({patient.email})
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <TextField
            fullWidth
            label="Diagnostic"
            multiline
            rows={3}
            value={newRecord.diagnosis}
            onChange={(e) => setNewRecord({ ...newRecord, diagnosis: e.target.value })}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Prescription"
            multiline
            rows={3}
            value={newRecord.prescription}
            onChange={(e) => setNewRecord({ ...newRecord, prescription: e.target.value })}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Notes (optionnel)"
            multiline
            rows={2}
            value={newRecord.notes}
            onChange={(e) => setNewRecord({ ...newRecord, notes: e.target.value })}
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

export default MedicalRecords;