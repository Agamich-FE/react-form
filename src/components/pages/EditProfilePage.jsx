import React, {useState, useEffect} from 'react';
import {Snackbar, Alert, Typography, Box, CircularProgress} from '@mui/material';
import UserForm from '../UserForm/UserForm.jsx';
import {useNavigate} from 'react-router-dom'
import {validationSchema} from '../../validation/schema.js';
import dayjs from "dayjs";

const EditProfilePage = () => {
  const navigate = useNavigate();
  const [snackbar, setSnackbar] = useState({open: false, message: '', severity: 'success'});
  const [userInitialValues, setUserInitialValues] = useState(null);

  // useEffect runs once on component mount to load data
  useEffect(() => {
    const savedData = localStorage.getItem('userData');
    if (savedData) {
      const parsedData = JSON.parse(savedData);

      parsedData.dob = parsedData.dob ? dayjs(parsedData.dob) : null;
      setUserInitialValues(parsedData);
    }
  }, []);

  const handleFormSubmit = (values, {setSubmitting}) => {
    console.log('Profile Updated:', values);
    setSnackbar({open: true, message: 'Profile Updated Successfully!', severity: 'success'});
    setTimeout(() => {
      // Update data in localStorage
      localStorage.setItem('userData', JSON.stringify(values));
      setSubmitting(false);
      navigate('/profile');
    }, 1500);
  };

  // Show a loading indicator while fetching data
  if (!userInitialValues) {
    return (
      <Box sx={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh'}}>
        <CircularProgress/>
        <Typography sx={{ml: 2}}>Loading profile...</Typography>
      </Box>
    );
  }

  return (
    <>
      <UserForm
        initialValues={userInitialValues}
        validationSchema={validationSchema}
        onSubmit={handleFormSubmit}
        formTitle="Edit Your Profile"
      />
      <Snackbar open={snackbar.open} autoHideDuration={6000} onClose={() => setSnackbar({...snackbar, open: false})}>
        <Alert onClose={() => setSnackbar({...snackbar, open: false})} severity={snackbar.severity}
               sx={{width: '100%'}}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default EditProfilePage;