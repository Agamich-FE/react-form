import React, {useState} from 'react';
import {Snackbar, Alert} from '@mui/material';
import UserForm from "../UserForm/UserForm.jsx";
import {useNavigate} from 'react-router-dom';
import {validationSchema} from '../../validation/schema.js';

// Blank initial values for a new user
const initialValues = {
  fullName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  gender: '',
  hobbies: [],
  dob: null,
  country: null,
  linkedinUrl: '',
};

const SignUpPage = () => {
  const navigate = useNavigate();
  const [snackbar, setSnackbar] = useState({open: false, message: '', severity: 'success'});

  // Form submission handler
  const handleFormSubmit = (values, {setSubmitting, resetForm}) => {
    console.log('Form Submitted:', values);

    setSnackbar({open: true, message: 'Registration Successful!', severity: 'success'});
    resetForm();
    // Simulate an API call
    setTimeout(() => {
      // Save data to localStorage
      localStorage.setItem('userData', JSON.stringify(values));
      setSubmitting(false);
      navigate('/profile');
    }, 1500);
  };

  return (
    <>
      <UserForm
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleFormSubmit}
        formTitle="Create a New Account"
      />
      {/* Success message display */}
      <Snackbar open={snackbar.open} autoHideDuration={6000} onClose={() => setSnackbar({...snackbar, open: false})}>
        <Alert onClose={() => setSnackbar({...snackbar, open: false})} severity={snackbar.severity}
               sx={{width: '100%'}}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default SignUpPage;