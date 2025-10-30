import React from 'react';
import '../App.css';

export default function TablaAsistencias({ datos }) {
  if (datos.length === 0) {
    return <p>No hay asistencias registradas aún.</p>;
  }

  return (
    <table className="tabla-asistencias">
      <thead>
        <tr>
          <th>Fecha</th>
          <th>Hora</th>
          <th>Asignatura</th>
          <th>Estado</th>
          <th>Observaciones</th>
        </tr>
      </thead>
      <tbody>
        {datos.map((item, index) => (
          <tr key={index}>
            <td>{item.fecha}</td>
            <td>{item.hora}</td>
            <td>{item.asignatura}</td>
            <td>
              <span className={`badge ${item.estado}`}>
                {item.estado.charAt(0).toUpperCase() + item.estado.slice(1)}
              </span>
            </td>
            <td>{item.observaciones || '—'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
