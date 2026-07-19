import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import Breadcrumbs from './components/Breadcrumbs/Breadcrumbs';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Tratamientos from './pages/Tratamientos';
import Equipo from './pages/Equipo';
import Resultados from './pages/Resultados';
import Contacto from './pages/Contacto';
import AdminPanel from './pages/AdminPanel';
import Login from './pages/Login';
import Registro from './pages/Registro';
import MiPanel from './pages/MiPanel';
import AvisoLegal from './pages/AvisoLegal';
import Privacidad from './pages/Privacidad';
import Cookies from './pages/Cookies';
import AdminRoute from './components/Auth/AdminRoute';
import PacienteRoute from './components/Auth/PacienteRoute';
// Tratamientos individuales
import Invisalign from './pages/tratamientos/Invisalign';
import Implantes from './pages/tratamientos/Implantes';
import Carillas from './pages/tratamientos/Carillas';
import Blanqueamiento from './pages/tratamientos/Blanqueamiento';
import Ortodoncia from './pages/tratamientos/Ortodoncia';
import Endodoncia from './pages/tratamientos/Endodoncia';
import Periodoncia from './pages/tratamientos/Periodoncia';
import CirugiaOral from './pages/tratamientos/CirugiaOral';
import OdontologiaGeneral from './pages/tratamientos/OdontologiaGeneral';
import './App.css';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="app">
        <Header />
        <Breadcrumbs />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tratamientos" element={<Tratamientos />} />
            <Route path="/tratamientos/odontologia" element={<OdontologiaGeneral />} />
            <Route path="/tratamientos/invisalign" element={<Invisalign />} />
            <Route path="/tratamientos/implantes" element={<Implantes />} />
            <Route path="/tratamientos/carillas" element={<Carillas />} />
            <Route path="/tratamientos/blanqueamiento" element={<Blanqueamiento />} />
            <Route path="/tratamientos/ortodoncia" element={<Ortodoncia />} />
            <Route path="/tratamientos/endodoncia" element={<Endodoncia />} />
            <Route path="/tratamientos/periodoncia" element={<Periodoncia />} />
            <Route path="/tratamientos/cirugia" element={<CirugiaOral />} />
            <Route path="/equipo" element={<Equipo />} />
            <Route path="/resultados" element={<Resultados />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<Registro />} />
            <Route
              path="/mi-panel"
              element={(
                <PacienteRoute>
                  <MiPanel />
                </PacienteRoute>
              )}
            />
            <Route
              path="/admin"
              element={(
                <AdminRoute>
                  <AdminPanel />
                </AdminRoute>
              )}
            />
            <Route path="/aviso-legal" element={<AvisoLegal />} />
            <Route path="/privacidad" element={<Privacidad />} />
            <Route path="/cookies" element={<Cookies />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
