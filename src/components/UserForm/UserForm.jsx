import React, {useState} from 'react';
import {
  Grid, Container, Typography, Box, RadioGroup, FormControlLabel, Radio,
  FormGroup, Checkbox, Autocomplete, InputAdornment, IconButton, FormControl, FormLabel, FormHelperText
} from '@mui/material';
import {Formik, Form, Field} from 'formik';  // Wrapper component to manage form state
import {DatePicker} from '@mui/x-date-pickers';
import {Visibility, VisibilityOff} from '@mui/icons-material';
import CustomTextField from "../FormElements/CustomTextField/CustomTextField.jsx";
import CustomButton from "../FormElements/CustomButton/CustomButton.jsx";


const countries = [{label: 'Ukraine', code: 'UA'}, {label: 'Poland', code: 'PL'}, {label: 'United States', code: 'US'}];
const hobbiesList = ['Reading', 'Sports', 'Music', 'Traveling'];

const UserForm = ({initialValues, validationSchema, onSubmit, formTitle}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Container maxWidth="md">
      <Box sx={{marginTop: 4, marginBottom: 4}}>
        <Typography variant="h4" gutterBottom>
          {formTitle}
        </Typography>
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={onSubmit}
          enableReinitialize
        >
          {({values, setFieldValue, errors, touched}) => (
            <Form>
              <Grid container spacing={3}>
                <Grid size={{xs: 12, sm: 4}}>
                  <CustomTextField name="fullName" label="Full Name"/>
                </Grid>
                <Grid size={{xs: 12, sm: 4}}>
                  <CustomTextField name="email" label="Email"/>
                </Grid>
                <Grid size={{xs: 12, sm: 4}}>
                  <CustomTextField name="phone" label="Phone Number" placeholder="+380XXXXXXXXX"/>
                </Grid>
                <Grid size={{xs: 12, sm: 6}}>
                  <CustomTextField
                    name="password"
                    label="Password"
                    type={showPassword ? 'text' : 'password'}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                            {showPassword ? <VisibilityOff/> : <Visibility/>}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>
                <Grid size={{xs: 12, sm: 6}}>
                  <CustomTextField name="confirmPassword" label="Confirm Password" type="password"/>
                </Grid>
                <Grid size={{xs: 12, sm: 6}}>
                  <FormControl component="fieldset" error={touched.gender && !!errors.gender}>
                    <FormLabel component="legend">Gender</FormLabel>
                    <Field as={RadioGroup} name="gender" row>
                      <FormControlLabel value="female" control={<Radio/>} label="Female"/>
                      <FormControlLabel value="male" control={<Radio/>} label="Male"/>
                      <FormControlLabel value="other" control={<Radio/>} label="Other"/>
                    </Field>
                    <FormHelperText>{touched.gender && errors.gender}</FormHelperText>
                  </FormControl>
                </Grid>
                <Grid size={{xs: 12, sm: 6}}>
                  <FormControl component="fieldset" error={touched.hobbies && !!errors.hobbies}>
                    <FormLabel component="legend">Hobbies</FormLabel>
                    <FormGroup row>
                      {hobbiesList.map(hobby => (
                        <FormControlLabel
                          key={hobby}
                          control={<Field as={Checkbox} type="checkbox" name="hobbies" value={hobby}
                                          checked={values.hobbies.includes(hobby)}/>}
                          label={hobby}
                        />
                      ))}
                    </FormGroup>
                    <FormHelperText>{touched.hobbies && errors.hobbies}</FormHelperText>
                  </FormControl>
                </Grid>
                <Grid size={{xs: 12, sm: 4}}>
                  <DatePicker
                    label="Date of Birth"
                    value={values.dob}
                    onChange={(date) => setFieldValue('dob', date)}
                    // slotProps={params: <CustomTextField {...params} name="dob"/>}
                    slotProps={{customTextField: {name: 'dob'}}}
                    sx={{width: '100%'}}
                  />
                </Grid>
                <Grid size={{xs: 12, sm: 4}}>
                  <Autocomplete
                    options={countries}
                    getOptionLabel={(option) => option.label}
                    onChange={(e, value) => setFieldValue('country', value)}
                    value={values.country}
                    isOptionEqualToValue={(option, value) => option.code === value.code}
                    renderInput={(params) => <CustomTextField {...params} name="country" label="Country"/>}
                  />
                </Grid>
                <Grid size={{xs: 12, sm: 4}}>
                  <CustomTextField name="linkedinUrl" label="LinkedIn Profile URL"/>
                </Grid>
                <Grid size={{xs: 12}}>
                  <CustomButton fullWidth>
                    {initialValues.email ? 'Update Profile' : 'Create Account'}
                  </CustomButton>
                </Grid>
              </Grid>
            </Form>
          )}
        </Formik>
      </Box>
    </Container>
  );
};

export default UserForm;