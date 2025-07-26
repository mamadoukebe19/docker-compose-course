import React, { useEffect, useState } from 'react';
import { Container, Typography, Grid, Card, CardContent, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { CalendarToday, Assignment, Person } from '@mui/icons-material';

function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      navigate('/login');
    }
  }, [navigate]);

  if (!user) return null;

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Tableau de bord - {user.role === 'patient' ? 'Patient' : 'Médecin'}
      </Typography>
      
      <Grid container spacing={4} sx={{ mt: 2 }}>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <CalendarToday color="primary" sx={{ fontSize: 40, mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                Rendez-vous
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                {user.role === 'patient' 
                  ? 'Gérez vos rendez-vous médicaux'
                  : 'Consultez vos rendez-vous patients'
                }
              </Typography>
              <Button 
                variant="contained" 
                onClick={() => navigate('/appointments')}
                sx={{ mt: 2 }}
              >
                Voir les rendez-vous
              </Button>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Assignment color="primary" sx={{ fontSize: 40, mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                Dossiers médicaux
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                {user.role === 'patient' 
                  ? 'Consultez vos dossiers médicaux'
                  : 'Gérez les dossiers de vos patients'
                }
              </Typography>
              <Button 
                variant="contained" 
                onClick={() => navigate('/medical-records')}
                sx={{ mt: 2 }}
              >
                Voir les dossiers
              </Button>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Person color="primary" sx={{ fontSize: 40, mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                Profil
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Gérez vos informations personnelles
              </Typography>
              <Button 
                variant="contained" 
                sx={{ mt: 2 }}
                disabled
              >
                Bientôt disponible
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
}

export default Dashboard;