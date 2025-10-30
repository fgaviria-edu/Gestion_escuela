import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../App.css';

export default function EditarEstudianteModal({ estudiante, onClose, onGuardar }) {
  const [formData, setFormData] = useState(estudiante || {});
  const [mensaje, setMensaje] = useState('');

  useEffect(() => {
    const usuario = JSON.parse(localStorage.getItem('user'));
    if (usuario) {
      setFormData(prev => ({
        ...prev,
        documento: usuario.documento,
      }));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name.startsWith('acudiente.')) {
      const field = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        acudiente: {
          ...prev.acudiente,
          [field]: value,
        },
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.nombre || !formData.apellido || !formData.documento) {
      setMensaje('Faltan campos obligatorios');
      return;
    }

    if (!formData.acudiente?.nombre || !formData.acudiente?.email) {
      setMensaje('Faltan datos del acudiente');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email) || !emailRegex.test(formData.acudiente.email)) {
      setMensaje('Email inválido');
      return;
    }

    try {
      const res = await axios.post('http://localhost:8080/api/estudiantes', formData);
      if (res.status === 201 || res.status === 200) {
        onGuardar(res.data); // ✅ actualiza el estudiante en el componente padre
        onClose(); // ✅ cierra el modal
      } else {
        console.error('Respuesta inesperada:', res);
        setMensaje('Error inesperado al guardar');
      }
    } catch (err) {
      console.error('Error al guardar estudiante:', err);
      setMensaje('Error al guardar estudiante. Revisa la consola.');
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-contenido">
        <h2>Editar Estudiante</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" name="nombre" value={formData.nombre || ''} onChange={handleChange} placeholder="Nombre" required />
          <input type="text" name="apellido" value={formData.apellido || ''} onChange={handleChange} placeholder="Apellido" required />
          <input type="text" name="documento" value={formData.documento || ''} onChange={handleChange} placeholder="Documento" required />
          <input type="email" name="email" value={formData.email || ''} onChange={handleChange} placeholder="Email" required />
          <input type="text" name="celular" value={formData.celular || ''} onChange={handleChange} placeholder="Celular" required />
          <input type="text" name="grado" value={formData.grado || ''} onChange={handleChange} placeholder="Grado" required />
          <input type="text" name="direccion" value={formData.direccion || ''} onChange={handleChange} placeholder="Dirección" required />

          <h3>Datos del Acudiente</h3>
          <input type="text" name="acudiente.nombre" placeholder="Nombre del acudiente" value={formData.acudiente?.nombre || ''} onChange={handleChange} required />
          <input type="text" name="acudiente.parentesco" placeholder="Parentesco" value={formData.acudiente?.parentesco || ''} onChange={handleChange} required />
          <input type="text" name="acudiente.celular" placeholder="Celular del acudiente" value={formData.acudiente?.celular || ''} onChange={handleChange} required />
          <input type="email" name="acudiente.email" placeholder="Email del acudiente" value={formData.acudiente?.email || ''} onChange={handleChange} required />
          <input type="text" name="acudiente.direccion" placeholder="Dirección del acudiente" value={formData.acudiente?.direccion || ''} onChange={handleChange} required />

          <div className="modal-botones">
            <button type="submit" className="btn-guardar">Guardar</button>
            <button type="button" className="btn-cancelar" onClick={onClose}>Cancelar</button>
          </div>
        </form>
        {mensaje && <p className="mensaje">{mensaje}</p>}
      </div>
    </div>
  );
}
