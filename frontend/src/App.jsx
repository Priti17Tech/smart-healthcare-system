import React from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';

// Layouts
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PatientLayout from './layouts/PatientLayout';
import AdminLayout from './layouts/AdminLayout';

// Public Pages
import Home from './pages/Home';
import Doctors from './pages/Doctors';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Signup from './pages/Signup';

// Patient Portal Pages
import Dashboard from './pages/patient/Dashboard';
import BookAppointment from './pages/patient/BookAppointment';
import MyAppointments from './pages/patient/MyAppointments';
import MyProfile from './pages/patient/MyProfile';
import Treatment from './pages/patient/Treatment';
import Feedback from './pages/patient/Feedback';

// Admin Portal Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import ManagePatients from './pages/admin/ManagePatients';
import ManagePhysiotherapists from './pages/admin/ManagePhysiotherapists';
import ManageAppointments from './pages/admin/ManageAppointments';
import ManageServices from './pages/admin/ManageServices';
import ManageFeedback from './pages/admin/ManageFeedback';

const PublicLayout = () => (
  <div className="min-h-screen flex flex-col bg-white">
    <Navbar />
    <main className="flex-grow">
      <Outlet />
    </main>
    <Footer />
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Route>

        {/* Patient Portal Routes */}
        <Route path="/dashboard" element={<PatientLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="book-appointment" element={<BookAppointment />} />
          <Route path="appointments" element={<MyAppointments />} />
          <Route path="profile" element={<MyProfile />} />
          <Route path="treatments" element={<Treatment />} />
          <Route path="feedback" element={<Feedback />} />
        </Route>

        {/* Admin Portal Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="patients" element={<ManagePatients />} />
          <Route path="physiotherapists" element={<ManagePhysiotherapists />} />
          <Route path="appointments" element={<ManageAppointments />} />
          <Route path="services" element={<ManageServices />} />
          <Route path="feedback" element={<ManageFeedback />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
