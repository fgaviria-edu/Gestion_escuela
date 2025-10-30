import React, { useState } from 'react';
import '../App.css';

export default function FormularioAsistencia({ onRegistrar }) {
  const [asignatura, setAsignatura] = useState('');
  const [estado, setEstado] = useState('presente');
  const [observaciones, setObservaciones] = useState('');
  const [tardanzaMinutos, setTardanzaMinutos] = useState('');
  const [justificacion, setJustificacion] = useState('');
  const [notificar, setNotificar] = useState(true);

  const fechaActual = new Date().toISOString().slice(0, 10);
  const horaActual = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const handleSubmit = (e) => {
    e.preventDefault();

    const nuevaAsistencia = {
      fecha: fechaActual,
      hora: horaActual,
      asignatura,
      estado,
      tardanzaMinutos: estado === 'tardanza' ? tardanzaMinutos : null,
      justificacion: estado === 'justificado' ? justificacion : null,
      observaciones,
      notificarFamilia: notificar,
    };

    onRegistrar(nuevaAsistencia);

    // Resetear formulario
    setAsignatura('');
    setEstado('presente');
    setObservaciones('');
    setTardanzaMinutos('');
    setJustificacion('');
    setNotificar(true);
  };

  return (
    <form className="formulario-asistencia" onSubmit={handleSubmit}>
      <h3>Registrar Asistencia</h3>

      <label>Fecha</label>
      <input type="text" value={fechaActual} disabled />

      <label>Hora</label>
      <input type="text" value={horaActual} disabled />

      <label>Asignatura</label>
      <select value={asignatura} onChange={(e) => setAsignatura(e.target.value)} required>
        <option value="">Selecciona una asignatura</option>
        <option value="Matemáticas">Matemáticas</option>
        <option value="Lengua">Lengua</option>
        <option value="Ciencias">Ciencias</option>
        <option value="Historia">Historia</option>
        <option value="Educación Física">Educación Física</option>
      </select>

      <label>Estado</label>
      <select value={estado} onChange={(e) => setEstado(e.target.value)} required>
        <option value="presente">Presente</option>
        <option value="ausente">Ausente</option>
        <option value="tardanza">Tardanza</option>
        <option value="justificado">Justificado</option>
      </select>

      {estado === 'tardanza' && (
        <>
          <label>Minutos de tardanza</label>
          <input
            type="number"
            min="1"
            value={tardanzaMinutos}
            onChange={(e) => setTardanzaMinutos(e.target.value)}
            required
          />
        </>
      )}

      {estado === 'justificado' && (
        <>
          <label>Motivo de justificación</label>
          <textarea
            value={justificacion}
            onChange={(e) => setJustificacion(e.target.value)}
            required
          />
        </>
      )}

      <label>Observaciones</label>
      <textarea
        value={observaciones}
        onChange={(e) => setObservaciones(e.target.value)}
      />


      <button type="submit" className="perfil-boton">Guardar Asistencia</button>
    </form>
  );
}
