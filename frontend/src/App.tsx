import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { lazy, Suspense, useMemo } from "react";
import { useSession } from "./Custom/useSession";
import LoadingSpinner from "./Custom/LoadingSpinner";
import Layout from "./Component/Layout";

const Login = lazy(() => import("./Component/Login"));
const Forgotpassword = lazy(() => import("./Component/Forgotpassword"));
const Dashboard = lazy(() => import("./Component/Dashboard"));

function App() {
  const { isAuthenticated } = useSession();

  return (
 <Router>
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />} />
          <Route path="/forgot-password" element={<Forgotpassword />} />

          {/* Protected Routes with Layout */}
          {isAuthenticated && (
            <Route element={<Layout />}>
              <Route path="/dashboard" element={<Dashboard />} />

            </Route>
          )}

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;