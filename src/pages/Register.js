import React from 'react';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import { Card, Button, Form as BSForm, Alert } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { register } from '../slices/authSlice';
import { Link } from 'react-router-dom';

const RegisterSchema = Yup.object().shape({
  name: Yup.string().min(2, 'Too Short!').required('Required'),
  email: Yup.string().email('Invalid email').required('Required'),
  password: Yup.string().min(6, 'Password must be 6+ chars').required('Required'),
});

const Register = () => {
  const dispatch = useDispatch();
  const { error } = useSelector(state => state.auth);

  return (
    <div className="row justify-content-center mt-5">
      <div className="col-md-5">
        <Card className="shadow-sm p-4">
          <h2 className="text-center mb-4 fw-bold">Create Account</h2>
          {error && <Alert variant="danger">{error}</Alert>}
          <Formik
            initialValues={{ name: '', email: '', password: '' }}
            validationSchema={RegisterSchema}
            onSubmit={(values) => dispatch(register(values))}
          >
            {({ errors, touched }) => (
              <Form>
                <BSForm.Group className="mb-3">
                  <BSForm.Label>Full Name</BSForm.Label>
                  <Field name="name" className={`form-control ${errors.name && touched.name ? 'is-invalid' : ''}`} />
                  {errors.name && touched.name ? <div className="invalid-feedback">{errors.name}</div> : null}
                </BSForm.Group>

                <BSForm.Group className="mb-3">
                  <BSForm.Label>Email Address</BSForm.Label>
                  <Field name="email" type="email" className={`form-control ${errors.email && touched.email ? 'is-invalid' : ''}`} />
                  {errors.email && touched.email ? <div className="invalid-feedback">{errors.email}</div> : null}
                </BSForm.Group>

                <BSForm.Group className="mb-4">
                  <BSForm.Label>Password</BSForm.Label>
                  <Field name="password" type="password" className={`form-control ${errors.password && touched.password ? 'is-invalid' : ''}`} />
                  {errors.password && touched.password ? <div className="invalid-feedback">{errors.password}</div> : null}
                </BSForm.Group>

                <Button variant="primary" type="submit" className="w-100 py-2 fw-bold">Register</Button>
                <div className="text-center mt-3">
                  Already have an account? <Link to="/login">Login</Link>
                </div>
              </Form>
            )}
          </Formik>
        </Card>
      </div>
    </div>
  );
};

export default Register;
