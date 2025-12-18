import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

import './App.css'

import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import CssBaseline from '@mui/material/CssBaseline';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import SignUpPage from "./components/pages/SignUpPage.jsx";
import EditProfilePage from "./components/pages/EditProfilePage.jsx";
import UserProfilePage from "./components/pages/UserProfilePage.jsx";

const theme = createTheme();

// A protected route component to handle redirection
const ProtectedRoute = ({ children }) => {
  const hasData = !!localStorage.getItem('userData');
  if (!hasData) {
    // If no user data, redirect to the sign-up page
    return <Navigate to="/signup" replace />;
  }
  return children;
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <CssBaseline />
        <BrowserRouter>
          <Routes>
            {/* Route for the sign-up page */}
            <Route path="/signup" element={<SignUpPage />} />

            {/* Protected route for the user profile page */}
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <UserProfilePage />
                </ProtectedRoute>
              }
            />

            {/* Protected route for the edit profile page */}
            <Route
              path="/edit"
              element={
                <ProtectedRoute>
                  <EditProfilePage />
                </ProtectedRoute>
              }
            />

            {/* Default route: redirect to profile if logged in, else to signup */}
            <Route
              path="*"
              element={<Navigate to={localStorage.getItem('userData') ? "/profile" : "/signup"} replace />}
            />
          </Routes>
        </BrowserRouter>
      </LocalizationProvider>
    </ThemeProvider>
  );
}

export default App;
