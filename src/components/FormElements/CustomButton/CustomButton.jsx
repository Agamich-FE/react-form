import React from 'react';
import {Button} from '@mui/material';
import {useFormikContext} from 'formik';

const CustomButton = ({children, ...otherProps}) => {
  // 'useFormikContext()' - function connects to the <Formik> wrapper higher up in your code
  // 'submitForm' - function triggers the form submission process
  const {submitForm} = useFormikContext();

  const handleSubmit = () => {
    submitForm();
  };

  const configButton = {
    ...otherProps,
    variant: 'contained',
    color: 'primary',
    fullWidth: true,
    onClick: handleSubmit,
  };

  return <Button {...configButton}>{children}</Button>;
}

export default CustomButton;