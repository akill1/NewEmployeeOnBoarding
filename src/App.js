import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Route, Routes, Navigate } from "react-router-dom";
import "./App.css";

// --- 1. IMPORT OUR SECURITY FILES ---
import ProtectedRoute from './ProtectedRoute';
import { useAuth } from './useAuth'; // We need this to get the user

import Header from "./components/HeaderComponents/Header";
import SideBarContainer from "./containers/SideBar-container/SideBarContainer";
import EmployeeModuleContainer from "./containers/EmployeeModuleConatiner/EmployeeModuleConatianer";

// Sample placeholder pages
const Dashboard = () => <div>Dashboard</div>;
const Students = () => <div>Students</div>;
const Application = () => <div>Application</div>;
const Fleet = () => <div>Fleet</div>;
const Warehouse = () => <div>Warehouse</div>;
const Sms = () => <div>SMS</div>;
const QuestionBank = () => <div>Question Bank</div>;
const AssetsManagement = () => <div>Assets Management</div>;
const PaymentsService = () => <div>Payment Services</div>;
const Cctv = () => <div>CCTV</div>;
const Hrms = () => <div>HRMS</div>;
const Masters = () => <div>Masters</div>;

// --- 2. ADD PLACEHOLDER UTILITY PAGES ---
const LoginPage = () => <div>Login Page</div>;
const AccessDeniedPage = () => <div>Access Denied</div>;

// Create QueryClient instance
const queryClient = new QueryClient();

// Main layout with sidebar and routes
function AppWrapper() {
  // Get user info to see if we should render sidebar
  // This is a simple way to hide sidebar on login/denied pages
  const { user } = useAuth(); 

  return (
    <div className="whole_container">
      {/* Only show Header/Sidebar if user is logged in */}
      {user && <Header />}
      {user && (
        <aside>
          <SideBarContainer />
        </aside>
      )}

      <main className="main_content">
        <Routes>
          {/* --- 3. ADD PUBLIC ROUTES --- */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/access-denied" element={<AccessDeniedPage />} />

          {/* --- 4. UPDATE PROTECTED ROUTES --- */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="scopes/students" element={<Students />} />
          <Route path="/application" element={<Application />} />
          
          {/* --- THIS IS THE OLD ROUTE (DELETE IT) --- */}
          {/* <Route path="scopes/employee/*" element={<EmployeeModuleContainer />} /> */}

          {/* --- 5. ADD OUR NEW SECURE ROUTES --- */}

          {/* --- DO ROUTE (THE "DOOR") --- */}
          <Route
            path="scopes/employee/do-review/:taskId/*" // Added /* for nested routes
            element={
              <ProtectedRoute allowedRoles={['DO']}>
                <EmployeeModuleContainer role="DO" />
              </ProtectedRoute>
            }
          />

          {/* --- CO ROUTE (THE "CO DOOR") --- */}
          <Route
            path="scopes/employee/co-review/:taskId/*" // Added /* for nested routes
            element={
              <ProtectedRoute allowedRoles={['CO']}>
                <EmployeeModuleContainer role="CO" />
              </ProtectedRoute>
            }
          />
          
          {/* ... (other routes) ... */}
          <Route path="/fleet" element={<Fleet />} />
          <Route path="/warehouse" element={<Warehouse />} />
          <Route path="/sms" element={<Sms />} />
          <Route path="/question-bank" element={<QuestionBank />} />
          <Route path="/assets-management" element={<AssetsManagement />} />
          <Route path="/payments-service" element={<PaymentsService />} />
          <Route path="/cctv" element={<Cctv />} />
          <Route path="/hrms" element={<Hrms />} />
          <Route path="/masters" element={<Masters />} />
        </Routes>
      </main>
    </div>
  );
}

// Root App component
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppWrapper />
    </QueryClientProvider>
  );
}

export default App;