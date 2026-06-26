import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Dashboard</h1>

      <h2>Welcome, {user?.name}</h2>

      <br />

      <Link to="/jobs">
          Browse Jobs
      </Link>

      <br /><br />

      <Link to="/my-applications">
          My Applications
      </Link>

      <br /><br />

      <Link to="/profile">
          My Profile
      </Link>

      <p>Email: {user?.email}</p>

      <p>Role: {user?.role}</p>

      {user?.role === "recruiter" ? (
        <h3>Recruiter Dashboard</h3>
      ) : (
        <h3>Applicant Dashboard</h3>
      )}

      <br /><br />

      <button onClick={handleLogout}>
        Logout
      </button>

    </div>
  );
}

export default Dashboard;