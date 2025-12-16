
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './features/dashboard/Dashboard';
import { Transport } from './features/transport/Transport';
import { ThemeProvider } from './context/ThemeContext';

import { Referrals } from './features/referrals/Referrals';
import { Admissions } from './features/admissions/Admissions';
import { Analytics } from './features/analytics/Analytics';
import { Admin } from './features/admin/Admin';
import { Settings } from './features/settings/Settings';
import { Profile } from './features/profile/Profile';
import { Login } from './features/auth/Login';
import { Signup } from './features/auth/Signup';
import { Departments } from './features/departments/Departments';
import { DoctorsSchedule } from './features/schedule/DoctorsSchedule';
import { Payments } from './features/finance/Payments';
import { Inventory } from './features/inventory/Inventory';
import { Messages } from './features/messages/Messages';

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <Router>
        <Routes>
          {/* Public Authentication Routes - No Layout */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected Routes - Wrapped in Layout */}
          <Route path="*" element={
            <Layout>
              <Routes>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/referrals" element={<Referrals />} />
                <Route path="/admissions" element={<Admissions />} />
                <Route path="/departments" element={<Departments />} />
                <Route path="/schedule" element={<DoctorsSchedule />} />
                <Route path="/payments" element={<Payments />} />
                <Route path="/inventory" element={<Inventory />} />
                <Route path="/messages" element={<Messages />} />
                <Route path="/transport" element={<Transport />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/admin" element={<Admin />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="*" element={<div className="p-10 text-center text-slate-500">Page Not Found</div>} />
              </Routes>
            </Layout>
          } />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
