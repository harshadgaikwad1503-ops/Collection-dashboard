import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { PatientProvider } from './context/PatientContext';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import PatientRegistration from './components/PatientRegistration';
import Reports from './components/Reports';

function App() {
  return (
    <PatientProvider>
      <Router>
        <div className="min-h-screen bg-slate-50">
          <Header />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/patient-registration" element={<PatientRegistration />} />
            <Route path="/reports" element={<Reports />} />
          </Routes>
        </div>
      </Router>
    </PatientProvider>
  );
}

export default App;