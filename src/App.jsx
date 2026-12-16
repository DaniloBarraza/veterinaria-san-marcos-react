import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import RutaProtegida from './components/RutaProtegida';
import Login from './pages/Login';
import Home from './pages/Home';
import Citas from './pages/Citas';
import FichaClinica from './pages/FichaClinica';
import Vacunacion from './pages/Vacunacion';
import Reportes from './pages/Reportes';
import NoAutorizado from './pages/NoAutorizado';

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/no-autorizado" element={<NoAutorizado />} />
        <Route path="/inicio" element={<RutaProtegida modulo="inicio"><Home /></RutaProtegida>} />
        <Route path="/citas" element={<RutaProtegida modulo="citas"><Citas /></RutaProtegida>} />
        <Route path="/ficha-clinica" element={<RutaProtegida modulo="fichas"><FichaClinica /></RutaProtegida>} />
        <Route path="/vacunacion" element={<RutaProtegida modulo="vacunacion"><Vacunacion /></RutaProtegida>} />
        <Route path="/reportes" element={<RutaProtegida modulo="reportes"><Reportes /></RutaProtegida>} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
