import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Estudiante from './pages/Estudiante';
import FormularioAsistencia from './components/FormularioAsistencia';
import TablaAsistencias from './components/TablaAsistencias';
import ListadoEstudiantes from './components/ListadoEstudiantes';
import Asistencia from './pages/Asistencia';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/estudiante" element={<Estudiante />} />
        <Route path="/listado-estudiantes" element={<ListadoEstudiantes />} />
        <Route path="/formulario-asistencia" element={<FormularioAsistencia onRegistrar={() => {}} />} />
        <Route path="/asistencia" element={<Asistencia />} />
        <Route path="/tabla-asistencias" element={<TablaAsistencias datos={[]} />} />
        <Route path="*" element={<h2 className="text-center mt-5">Página no encontrada</h2>} />
      </Routes>
    </Router>
  );
}

