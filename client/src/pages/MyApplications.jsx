import { useEffect, useState } from "react";
import API from "../services/api";

function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const res = await API.get("/applications/my");
      setApplications(res.data.applications || []);
    } catch (err) {
      console.log(err);
      setApplications([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h3 style={{ padding: "30px" }}>Loading...</h3>;
  }

  return (
    <div style={{ padding: "30px" }}>
      <h2>My Applications</h2>

      {applications.length === 0 ? (
        <p>No applications found</p>
      ) : (
        applications.map((app) => (
          <div
            key={app._id}
            style={{
              border: "1px solid gray",
              marginBottom: 15,
              padding: 15,
              borderRadius: 8
            }}
          >
            <h3>{app.job?.title || "Job Removed"}</h3>

            <p>
              <strong>Company:</strong>{" "}
              {app.job?.company || "N/A"}
            </p>

            <p>
              <strong>Status:</strong> {app.status}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default MyApplications;