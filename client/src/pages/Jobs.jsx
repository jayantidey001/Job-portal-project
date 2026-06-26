import { useEffect, useState, useContext } from "react";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await API.get("/jobs");
      setJobs(response.data.jobs);
    } catch (error) {
      console.log(error);
      setJobs([]);
    }
  };

  const applyJob = async (jobId) => {
    try {
      await API.post("/applications/apply", {
        jobId,
        resume: "Resume Submitted",
        message: "Interested in this opportunity."
      });

      alert("Application Submitted Successfully");
    } catch (error) {
      alert(error.response?.data?.message || "Application Failed");
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Available Jobs</h2>

      {jobs.length === 0 ? (
        <p>No Jobs Available</p>
      ) : (
        jobs.map((job) => (
          <div
            key={job._id}
            style={{
              border: "1px solid gray",
              padding: "15px",
              marginBottom: "20px",
              borderRadius: "8px",
            }}
          >
            <h3>{job.title}</h3>

            <p>
              <strong>Company:</strong> {job.company}
            </p>

            <p>{job.description}</p>

            <p>
              <strong>Location:</strong> {job.location}
            </p>

            <br />

            <button onClick={() => applyJob(job._id)}>
              Apply
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Jobs;