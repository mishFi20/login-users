import { useState } from 'react';
import { useNavigate } from 'react-router';

import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Container from 'react-bootstrap/Container';

import getUsers from '../services/getUser.js';
import useRequest from '../hooks/useRequest.js';

import { randomNumber } from '../utils/randomNumber.js';

import Loading from '../components/Loading.jsx';
import Error from '../components/Error.jsx';

import { useDispatch } from 'react-redux';
import { setUser } from '../features/user/userSlice.js';

const Login = () => {
  const dispatch = useDispatch();
  const { showData, error, loading } = useRequest(getUsers);
  const navigate = useNavigate();

  const handleLogin = async () => {
    const randomId = randomNumber();
    const userData = await showData(randomId);

    if (userData) {
      dispatch(setUser(userData));
    }
    navigate('/posts');
  };

  return (
    <>
      {error && <Error />}
      {
        loading ? (
          <Loading/>
        ):(
          <main className="min-vh-100 bg-light d-flex justify-content-center align-items-center p-3">
            <Container style={{ maxWidth: '420px' }}>
              <Card className="shadow-lg border-0 rounded-4 text-center p-4">
                <Card.Body>
                  <div className="bg-primary-subtle text-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '64px', height: '64px', fontSize: '2rem' }}>
                    👤
                  </div>
                  <Card.Title as="h2" className="fw-bold mb-2">
                    ¡Bienvenido!
                  </Card.Title>
                  <Card.Text className="text-muted small mb-4">
                    Haz clic abajo para iniciar sesión de forma aleatoria como uno de nuestros usuarios.
                  </Card.Text>
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-100 fw-semibold rounded-3 py-2 shadow-sm"
                    onClick={handleLogin}
                  >
                    Ingresar como usuario
                  </Button>
                </Card.Body>
              </Card>
            </Container>
          </main>
        )
      }
    </>
  );
};

export default Login;