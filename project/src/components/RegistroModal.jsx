import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../App.css';

export default function RegistroModal({ onClose, onRegistrar }) {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    documento: '',
    clave: '',
    rol: 'estudiante',
  });

  const [mensaje, setMensaje] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje('');

    try {
      // Verificar si el documento ya existe
      const check = await axios.get(`http://localhost:8080/api/usuarios/documento/${formData.documento}`);
      if (check.data) {
        setMensaje('El documento ya está registrado.');
        return;
      }
    } catch (err) {
      if (err.response?.status !== 404) {
        setMensaje('Error al verificar el documento.');
        return;
      }
      // Si es 404, el documento no existe y se puede continuar
    }

    try {
      // Crear usuario
      const usuarioResponse = await axios.post("http://localhost:8080/api/usuarios", {
        nombre: formData.nombre,
        email: formData.email,
        documento: formData.documento,
        clave: formData.clave,
        rol: formData.rol
      });

      // Si es estudiante, crear también el estudiante vinculado
      if (formData.rol === 'estudiante') {
        await axios.post("http://localhost:8080/api/estudiantes", {
          documento: formData.documento
        });
      }

      setMensaje('Registro exitoso');
      if (onRegistrar) onRegistrar();
      onClose();

      // Redirigir según el rol
      if (formData.rol === 'estudiante') {
        navigate('/estudiante?nuevo=true');
      } else {
        navigate('/docente');
      }

    } catch (error) {
      console.error("Error al registrar:", error);
      setMensaje('Error al registrar usuario o estudiante');
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-contenido">
        <h2>Crear Cuenta</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="nombre"
            placeholder="Nombre completo"
            value={formData.nombre}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Correo electrónico"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="documento"
            placeholder="Documento"
            value={formData.documento}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="clave"
            placeholder="Contraseña"
            value={formData.clave}
            onChange={handleChange}
            required
          />

          <label><strong>Tipo de usuario</strong></label>
          <div className="rol-opciones">
            <label>
              <input
                type="radio"
                name="rol"
                value="estudiante"
                checked={formData.rol === 'estudiante'}
                onChange={handleChange}
              />
              Soy estudiante
            </label>
            <label>
              <input
                type="radio"
                name="rol"
                value="docente"
                checked={formData.rol === 'docente'}
                onChange={handleChange}
              />
              Soy docente
            </label>
          </div>

          <div className="modal-botones">
            <button type="submit" className="btn-guardar">Registrar</button>
            <button type="button" className="btn-cancelar" onClick={onClose}>Cancelar</button>
          </div>
        </form>
        {mensaje && <p className="mensaje">{mensaje}</p>}
      </div>
    </div>
  );
}

