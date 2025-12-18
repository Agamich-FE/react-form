import React, { useState, useEffect } from 'react';
import { Box, Typography, Button, Container, Paper, Grid, Divider } from '@mui/material';
import { Link } from 'react-router-dom';
import dayjs from 'dayjs';

const UserProfilePage = () => {
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    // Load data from localStorage when the component mounts
    const savedData = localStorage.getItem('userData');
    if (savedData) {
      setUserData(JSON.parse(savedData));
    }
  }, []);

  if (!userData) {
    return (
      <Container>
        <Typography sx={{ mt: 4 }}>
          No user data found. Please <Link to="/signup">sign up</Link> first.
        </Typography>
      </Container>
    );
  }

  return (
    <Container component="main" maxWidth="md" sx={{ mt: 4 }}>
      <Paper elevation={3} sx={{ padding: 4 }}>
        <Typography variant="h4" gutterBottom>
          User Profile
        </Typography>
        <Divider sx={{ mb: 3 }} />
        <Grid container spacing={2}>
          <Grid size={{xs: 12, sm: 4}}>
            <Typography variant="h6">Full Name:</Typography>
            <Typography>{userData.fullName}</Typography>
          </Grid>
          <Grid size={{xs: 12, sm: 4}}>
            <Typography variant="h6">Email:</Typography>
            <Typography>{userData.email}</Typography>
          </Grid>
          <Grid size={{xs: 12, sm: 4}}>
            <Typography variant="h6">Phone Number:</Typography>
            <Typography>{userData.phone || 'N/A'}</Typography>
          </Grid>
          <Grid size={{xs: 12, sm: 4}}>
            <Typography variant="h6">Date of Birth:</Typography>
            <Typography>
              {userData.dob ? dayjs(userData.dob).format('MMMM D, YYYY') : 'N/A'}
            </Typography>
          </Grid>
          <Grid size={{xs: 12, sm: 4}}>
            <Typography variant="h6">Country:</Typography>
            <Typography>{userData.country?.label || 'N/A'}</Typography>
          </Grid>
          <Grid size={{xs: 12, sm: 4}}>
            <Typography variant="h6">Gender:</Typography>
            <Typography sx={{textTransform: 'capitalize'}}>{userData.gender || 'N/A'}</Typography>
          </Grid>
          <Grid size={{xs: 12, sm: 4}}>
            <Typography variant="h6">Hobbies:</Typography>
            <Typography>{userData.hobbies?.join(', ') || 'N/A'}</Typography>
          </Grid>
          <Grid item size={{xs: 12, sm: 4}}>
            <Typography variant="h6">LinkedIn URL:</Typography>
            <Typography>{userData.linkedinUrl || 'N/A'}</Typography>
          </Grid>
        </Grid>
        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Button
            component={Link} // Use Link component for routing
            to="/edit"      // The destination path
            variant="contained"
            color="primary"
          >
            Edit Information
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default UserProfilePage;