import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import EditarEstudianteModal from '../components/EditarEstudianteModal';
import '../App.css';
import axios from 'axios';

export default function Estudiante() {
  const navigate = useNavigate();
  const location = useLocation();
  const [mostrarModal, setMostrarModal] = useState(false);

  const [estudiante, setEstudiante] = useState({
    nombre: '',
    apellido: '',
    email: '',
    celular: '',
    grado: '',
    direccion: '',
    fechaNacimiento: '',
    tipoDocumento: '',
    documento: '',
    foto: '/img/usuario.png',
    acudiente: {
      nombre: '',
      parentesco: '',
      celular: '',
      email: '',
      direccion: '',
    },
  });

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
      navigate('/login');
      return;
    }

    const cargarEstudiante = async () => {
      try {
        const res = await axios.get(`http://localhost:8080/api/estudiantes/documento/${user.usuario}`);
        if (res.data) {
          setEstudiante(res.data);
        } else {
          const params = new URLSearchParams(location.search);
          if (params.get('nuevo') === 'true') {
            setEstudiante(prev => ({ ...prev, documento: user.usuario }));
            setMostrarModal(true);
          }
        }
      } catch (err) {
        console.error('Error al cargar estudiante:', err);
        const params = new URLSearchParams(location.search);
        if (params.get('nuevo') === 'true') {
          setEstudiante(prev => ({ ...prev, documento: user.usuario }));
          setMostrarModal(true);
        }
      }
    };

    cargarEstudiante();
  }, [location, navigate]);

  const guardarEstudiante = async (datosActualizados) => {
    try {
      const res = await axios.post('http://localhost:8080/api/estudiantes', datosActualizados);
      if (res.status === 201 || res.status === 200) {
        setEstudiante(datosActualizados);
        setMostrarModal(false);
      }
    } catch (err) {
      console.error('Error al guardar estudiante:', err);
    }
  };

  return (
    <div className="perfil-pagina">
      <div className="perfil-banner"></div>

      <div className="perfil-superior">
        <img src={estudiante.foto} alt="Foto de perfil" className="perfil-foto" />
        <div className="perfil-datos">
          <h1>{estudiante.nombre} {estudiante.apellido}</h1>
          <p className="perfil-grado">{estudiante.grado}</p>
        </div>
        <div className="perfil-botones">
          <button className="perfil-boton" onClick={() => setMostrarModal(true)}>
            Editar Estudiante
          </button>
          <button className="perfil-boton cerrar" onClick={() => navigate('/login')}>
            Cerrar Sesión
          </button>
        </div>
      </div>

      <div className="perfil-informacion">
        <h2>Información del Estudiante</h2>
        <p><strong>Documento:</strong> {estudiante.tipoDocumento} {estudiante.documento}</p>
        <p><strong>Fecha de nacimiento:</strong> {estudiante.fechaNacimiento}</p>
        <p><strong>Email:</strong> {estudiante.email}</p>
        <p><strong>Celular:</strong> {estudiante.celular}</p>
        <p><strong>Dirección:</strong> {estudiante.direccion}</p>

        <h2 style={{ marginTop: '2rem' }}>Información del Acudiente</h2>
        <p><strong>Nombre:</strong> {estudiante.acudiente?.nombre || '—'}</p>
        <p><strong>Parentesco:</strong> {estudiante.acudiente?.parentesco || '—'}</p>
        <p><strong>Celular:</strong> {estudiante.acudiente?.celular || '—'}</p>
        <p><strong>Email:</strong> {estudiante.acudiente?.email || '—'}</p>
        <p><strong>Dirección:</strong> {estudiante.acudiente?.direccion || '—'}</p>
      </div>

      <div className="perfil-panel">
        <h3>Panel de Información</h3>
        <p className="text-muted">Aquí podrás ver estadísticas de asistencia, rendimiento académico o mensajes institucionales.</p>
      </div>

      {mostrarModal && (
        <EditarEstudianteModal
          estudiante={estudiante}
          onClose={() => setMostrarModal(false)}
          onGuardar={guardarEstudiante}
        />
      )}
    </div>
  );
}

