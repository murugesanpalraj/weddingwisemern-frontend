import React from 'react';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import { Card, Button, Form as BSForm, Alert } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../slices/authSlice';
import { Link } from 'react-router-dom';

const LoginSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Required'),
  password: Yup.string().required('Required'),
});

const Login = () => {
  const dispatch = useDispatch();
  const { error } = useSelector(state => state.auth);

  return (
    <div className="row justify-content-center mt-5">
      <div className="col-md-5">
        <Card className="shadow-sm p-4">
          <h2 className="text-center mb-4 fw-bold">Login</h2>
          {error && <Alert variant="danger">{error}</Alert>}
          <Formik
            initialValues={{ email: '', password: '' }}
            validationSchema={LoginSchema}
            onSubmit={(values) => dispatch(login(values))}
          >
            {({ errors, touched }) => (
              <Form>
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

                <Button variant="primary" type="submit" className="w-100 py-2 fw-bold">Sign In</Button>
                <div className="text-center mt-3">
                  Don't have an account? <Link to="/register">Register</Link>
                </div>
              </Form>
            )}
          </Formik>
        </Card>
      </div>
    </div>
  );
};

export default Login;
