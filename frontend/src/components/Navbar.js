import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { LocalHospital } from '@mui/icons-material';

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <LocalHospital sx={{ mr: 2 }} />
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          MediConnect
        </Typography>
        <Box>
          {token ? (
            <>
              <Button color="inherit" onClick={() => navigate('/dashboard')}>
                Tableau de bord
              </Button>
              <Button color="inherit" onClick={() => navigate('/appointments')}>
                Rendez-vous
              </Button>
              <Button color="inherit" onClick={() => navigate('/medical-records')}>
                Dossiers médicaux
              </Button>
              <Button color="inherit" onClick={handleLogout}>
                Déconnexion
              </Button>
            </>
          ) : (
            <>
              <Button color="inherit" onClick={() => navigate('/login')}>
                Connexion
              </Button>
              <Button color="inherit" onClick={() => navigate('/register')}>
                Inscription
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;