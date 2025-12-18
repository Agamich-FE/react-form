import React from 'react';
import {TextField} from '@mui/material';
import {useField} from 'formik';

const CustomTextField = ({name, ...otherProps}) => { // 'name' returns an array with two objects.
  // 'field' contains the essential event handlers and value required for an input:
  // value, onChange, onBlur, and name.

  // 'meta' contains metadata about the field's state:
  // error (the error message string),
  // touched (boolean: has the user clicked/typed in it?), and initialValue.
  const [field, meta] = useField(name);

  const configTextField = {
    ...field, // Formik props
    ...otherProps,
    fullWidth: true,
    variant: 'outlined',
  };

  if (meta && meta.touched && meta.error) { // This ensures we don't show an error before the user has even clicked on the field (which is bad UX).
    configTextField.error = true; // This is a Material-UI specific prop. When true, it turns the border and label red.
    configTextField.helperText = meta.error; // This is where Material-UI displays the small text below the input. We set it to
  }

  return <TextField {...configTextField} />;
}

export default CustomTextField;