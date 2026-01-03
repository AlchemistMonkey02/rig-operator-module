import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, ROLES } from './context/AuthContext';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import ProtectedRoute from './components/auth/ProtectedRoute';

// Applicant Components
import ApplicantLayout from './components/applicant/ApplicantLayout';
import ApplicantDashboard from './components/applicant/ApplicantDashboard';
import RegistrationForm from './components/applicant/RegistrationForm';
import DocumentUpload from './components/applicant/DocumentUpload';
import PaymentScreen from './components/applicant/PaymentScreen';
import ApplicationStatus from './components/applicant/ApplicationStatus';
import LicenseDownload from './components/applicant/LicenseDownload';

// DGO Components
import DGOLayout from './components/dgo/DGOLayout';
import DGODashboard from './components/dgo/DGODashboard';
import DocumentScrutiny from './components/dgo/DocumentScrutiny';
import InspectionModule from './components/dgo/InspectionModule';

// RSGWA Components
import RSGWALayout from './components/rsgwa/RSGWALayout';
import RSGWADashboard from './components/rsgwa/RSGWADashboard';
import ApprovalWorkflow from './components/rsgwa/ApprovalWorkflow';

// Enforcement Components
import EnforcementLayout from './components/enforcement/EnforcementLayout';
import EnforcementDashboard from './components/enforcement/EnforcementDashboard';
import FieldVerification from './components/enforcement/FieldVerification';
import IllegalRigDetection from './components/enforcement/IllegalRigDetection';

// Reports Components
import AnalyticsDashboard from './components/reports/AnalyticsDashboard';
import DistrictInventory from './components/reports/DistrictInventory';

// Public Components
import PublicLayout from './components/public/PublicLayout';
import RegisteredAgencies from './components/public/RegisteredAgencies';
import RigRegistrationInfo from './components/public/RigRegistrationInfo';
import RenewalComplianceInfo from './components/public/RenewalComplianceInfo';
import Guidelines from './components/public/Guidelines';

const Home = () => <Navigate to="/login" replace />;
const Unauthorized = () => (
  <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50">
    <h1 className="text-4xl font-bold text-red-600 mb-4">Unauthorized Access</h1>
    <p className="text-slate-600 mb-6">You do not have permission to view this page.</p>
    <a href="/login" className="text-primary-600 hover:text-primary-700 font-medium">Return to Login</a>
  </div>
);

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/unauthorized" element={<Unauthorized />} />

          {/* Public Portal Routes */}
          <Route path="/public" element={<PublicLayout />}>
            <Route path="registered-agencies" element={<RegisteredAgencies />} />
            <Route path="rig-registration" element={<RigRegistrationInfo />} />
            <Route path="renewal-compliance" element={<RenewalComplianceInfo />} />
            <Route path="guidelines" element={<Guidelines />} />
            <Route index element={<Navigate to="rig-registration" replace />} />
          </Route>

          {/* Applicant Routes */}
          <Route element={<ProtectedRoute allowedRoles={[ROLES.RIG_OWNER]} />}>
            <Route element={<ApplicantLayout />}>
              <Route path="/applicant/dashboard" element={<ApplicantDashboard />} />
              <Route path="/applicant/apply" element={<RegistrationForm />} />
              <Route path="/applicant/upload-documents" element={<DocumentUpload />} />
              <Route path="/applicant/payment" element={<PaymentScreen />} />
              <Route path="/applicant/status" element={<ApplicationStatus />} />
              <Route path="/applicant/license" element={<LicenseDownload />} />
            </Route>
          </Route>

          {/* DGO Routes */}
          <Route element={<ProtectedRoute allowedRoles={[ROLES.DGO]} />}>
            <Route element={<DGOLayout />}>
              <Route path="/dgo/dashboard" element={<DGODashboard />} />
              <Route path="/dgo/scrutiny/:applicationId?" element={<DocumentScrutiny />} />
              <Route path="/dgo/inspection/:applicationId?" element={<InspectionModule />} />
              <Route path="/dgo/reports/analytics" element={<AnalyticsDashboard />} />
              <Route path="/dgo/reports/inventory" element={<DistrictInventory />} />
            </Route>
          </Route>

          {/* RSGWA Routes */}
          <Route element={<ProtectedRoute allowedRoles={[ROLES.RSGWA]} />}>
            <Route element={<RSGWALayout />}>
              <Route path="/rsgwa/dashboard" element={<RSGWADashboard />} />
              <Route path="/rsgwa/approval/:applicationId?" element={<ApprovalWorkflow />} />
              <Route path="/rsgwa/reports/analytics" element={<AnalyticsDashboard />} />
              <Route path="/rsgwa/reports/inventory" element={<DistrictInventory />} />
            </Route>
          </Route>

          {/* Enforcement Routes */}
          <Route element={<ProtectedRoute allowedRoles={[ROLES.ENFORCEMENT]} />}>
            <Route element={<EnforcementLayout />}>
              <Route path="/enforcement/dashboard" element={<EnforcementDashboard />} />
              <Route path="/enforcement/verify" element={<FieldVerification />} />
              <Route path="/enforcement/report-illegal" element={<IllegalRigDetection />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
