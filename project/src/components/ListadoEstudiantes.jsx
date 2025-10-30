import React, { useEffect, useState } from 'react';

export default function ListadoEstudiantes() {
  const [estudiantes, setEstudiantes] = useState([]);

  useEffect(() => {
    // Aquí puedes conectar con tu backend
    fetch('http://localhost:8080/api/estudiantes')
      .then((res) => res.json())
      .then((data) => setEstudiantes(data))
      .catch((error) => console.error('Error al cargar estudiantes:', error));
  }, []);

  return (
    <div className="container-fluid py-4">
      <h2 className="mb-4">Listado de Estudiantes</h2>

      {estudiantes.length === 0 ? (
        <p className="text-muted">No hay estudiantes registrados.</p>
      ) : (
        <table className="table table-bordered table-striped">
          <thead className="thead-dark">
            <tr>
              <th>Nombre</th>
              <th>Apellido</th>
              <th>Email</th>
              <th>Celular</th>
              <th>Grado</th>
              <th>Dirección Principal</th>
              <th>Dirección Secundaria</th>
            </tr>
          </thead>
          <tbody>
            {estudiantes.map((e) => (
              <tr key={e.id}>
                <td>{e.nombre}</td>
                <td>{e.apellido}</td>
                <td>{e.email}</td>
                <td>{e.celular}</td>
                <td>{e.grado}</td>
                <td>{e.direccion1}</td>
                <td>{e.direccion2}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
