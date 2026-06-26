import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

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

      <p>Email: {user?.email}</p>
      <p>Role: {user?.role}</p>

      <br />

      {/* COMMON FOR ALL */}
      <Link to="/jobs">Browse Jobs</Link>

      <br /><br />

      {/* 👇 APPLICANT ONLY */}
      {user?.role === "applicant" && (
        <>
          <Link to="/applications">My Applications</Link>
          <br />
          <Link to="/profile">My Profile</Link>
        </>
      )}

      {/* 👇 RECRUITER ONLY */}
      {user?.role === "recruiter" && (
        <>
          <h3>Recruiter Dashboard</h3>
          <Link to="/recruiter">
            <button>Go to Recruiter Panel</button>
          </Link>
        </>
      )}

      <br /><br />

      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;