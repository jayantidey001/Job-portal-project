import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import Jobs from "./pages/Jobs";
import MyApplications from "./pages/MyApplications";
import Profile from "./pages/Profile";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import PostJob from "./pages/PostJob";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";

function App() {
  const { user } = useContext(AuthContext);

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* DASHBOARD */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute user={user}>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      {/* JOBS (ALL LOGGED IN USERS) */}
      <Route
        path="/jobs"
        element={
          <ProtectedRoute user={user}>
            <Jobs />
          </ProtectedRoute>
        }
      />

      {/* APPLICANT ONLY */}
      <Route
        path="/my-applications"
        element={
          <ProtectedRoute user={user} role="applicant">
            <MyApplications />
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute user={user} role="applicant">
            <Profile />
          </ProtectedRoute>
        }
      />

      {/* RECRUITER ONLY */}
      <Route
        path="/recruiter"
        element={
          <ProtectedRoute user={user} role="recruiter">
            <RecruiterDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/post-job"
        element={
          <ProtectedRoute user={user} role="recruiter">
            <PostJob />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;