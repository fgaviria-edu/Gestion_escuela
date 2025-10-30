import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RegistroModal from '../components/RegistroModal';
import '../App.css';
import axios from 'axios';

export default function Login() {
  const [documento, setDocumento] = useState('');
  const [clave, setClave] = useState('');
  const [mostrarRegistro, setMostrarRegistro] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!documento.trim() || !clave.trim()) {
      alert('Por favor completa todos los campos');
      return;
    }

    try {
      const res = await axios.post('http://localhost:8080/api/login', {
        documento,
        clave
      });

      const { estado, rol, tieneEstudiante } = res.data;

      if (estado === 'ok') {
        localStorage.setItem('user', JSON.stringify({ documento, rol }));

        if (rol === 'estudiante') {
          navigate(tieneEstudiante ? '/estudiante' : '/estudiante?nuevo=true');
        } else {
          navigate('/docente');
        }
      } else {
        alert('Credenciales incorrectas');
      }
    } catch (err) {
      console.error('Error al iniciar sesión:', err);
      alert('Error al iniciar sesión');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title"><strong>Bienvenido</strong></h2>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <input
              type="text"
              name="documento"
              className="form-control login-input"
              placeholder="Documento"
              value={documento}
              onChange={(e) => setDocumento(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <input
              type="password"
              name="clave"
              className="form-control login-input"
              placeholder="Contraseña"
              value={clave}
              onChange={(e) => setClave(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            className="login-button"
            style={{ backgroundColor: '#1744ca' }}
          >
            <strong>Iniciar sesión</strong>
          </button>
        </form>
        <div className="login-footer">
          <p><a href="#"><strong>¿Olvidaste tu contraseña?</strong></a></p>
          <p><a href="#" onClick={(e) => {
            e.preventDefault();
            setMostrarRegistro(true);
          }}><strong>Crear una cuenta</strong></a></p>
        </div>
      </div>

      {mostrarRegistro && (
        <RegistroModal
          onClose={() => setMostrarRegistro(false)}
          onRegistrar={() => {
            setMostrarRegistro(false);
          }}
        />
      )}
    </div>
  );
}
