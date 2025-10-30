import React, { useState } from 'react';
import FormularioAsistencia from '../components/FormularioAsistencia';
import TablaAsistencias from '../components/TablaAsistencias';
import '../App.css';

export default function Asistencia() {
  const [asistencias, setAsistencias] = useState([]);

  const agregarAsistencia = (nueva) => {
    setAsistencias([...asistencias, nueva]);
  };

  return (
    <div className="asistencia-pagina">
      <div className="asistencia-header">
        <h1>Registro de Asistencia</h1>
        <p>Completa el formulario para registrar la asistencia del estudiante.</p>
      </div>

      <div className="asistencia-contenido">
        <div className="asistencia-formulario">
          <FormularioAsistencia onRegistrar={agregarAsistencia} />
        </div>
        <div className="asistencia-panel">
          <h3>Panel de Información</h3>
          <p className="text-muted">Puedes agregar aquí estadísticas, alertas o mensajes institucionales.</p>
        </div>
      </div>

      <div className="asistencia-listado">
        <h2>Listado de Asistencias</h2>
        <TablaAsistencias datos={asistencias} />
      </div>
    </div>
  );
}
