import { useEffect, useState, useContext } from "react";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

function RecruiterDashboard() {
  const { user } = useContext(AuthContext);
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetchMyJobs();
  }, []);

  const fetchMyJobs = async () => {
    try {
      const res = await API.get("/jobs");
      const allJobs = res.data.jobs || [];

      // filter only recruiter jobs
      const myJobs = allJobs.filter(
        (job) => job.recruiter?._id === user?.id
      );

      setJobs(myJobs);
    } catch (err) {
      console.log(err);
      setJobs([]);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Recruiter Dashboard</h2>

      <Link to="/post-job">
        <button>Post New Job</button>
      </Link>

      <h3 style={{ marginTop: "20px" }}>My Jobs</h3>

      {jobs.length === 0 ? (
        <p>No jobs posted yet</p>
      ) : (
        jobs.map((job) => (
          <div
            key={job._id}
            style={{
              border: "1px solid gray",
              padding: "15px",
              marginBottom: "15px",
              borderRadius: "8px"
            }}
          >
            <h3>{job.title}</h3>
            <p>{job.company}</p>

            <p>{job.location}</p>

            <Link to={`/applications/${job._id}`}>
              <button>View Applications</button>
            </Link>
          </div>
        ))
      )}
    </div>
  );
}

export default RecruiterDashboard;