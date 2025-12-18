import * as Yup from 'yup';

const phoneRegExp = /^(?:\+380|0)\d{9}$/;
// const phoneNumberRegex = /^(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;
const passwordRegExp = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{6,}$/;

// Yup validation schema object
export const validationSchema = Yup.object({
  fullName: Yup.string().required('Full Name is required'),
  email: Yup.string().email('Invalid email format').required('Email is required'),
  phone: Yup.string()
    .matches(phoneRegExp, 'Phone number must be a valid Ukrainian number (e.g., +380991234567)')
    .optional(),
  password: Yup.string()
    .matches(passwordRegExp, 'Password must be at least 6 characters, with one number and one special character')
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password'), null], 'Passwords must match')
    .required('Confirm Password is required'),
  gender: Yup.string().required('Please select a gender'),
  hobbies: Yup.array().min(1, 'Please select at least one hobby').of(Yup.string()),
  dob: Yup.date().required('Date of Birth is required').nullable(),
  country: Yup.object()
    .shape({
      label: Yup.string().required(),
      code: Yup.string().required(),
    })
    .required('Country is required')
    .nullable(),
  linkedinUrl: Yup.string().url('URL is not valid').nullable(),
});