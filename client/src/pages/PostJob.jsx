import { useState, useContext } from "react";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function PostJob() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    requirements: "",
    salary: "",
    location: "",
    jobType: "",
    company: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/jobs/create", formData, {
        headers: {
          Authorization: `Bearer ${user.token}`
        }
      });

      alert("Job Posted Successfully");
      navigate("/recruiter");
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Failed to post job");
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Post a Job</h2>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "500px" }}>
        
        <input
          name="title"
          placeholder="Job Title"
          onChange={handleChange}
          required
        />

        <input
          name="company"
          placeholder="Company"
          onChange={handleChange}
          required
        />

        <input
          name="location"
          placeholder="Location"
          onChange={handleChange}
          required
        />

        <input
          name="salary"
          placeholder="Salary"
          onChange={handleChange}
        />

        <input
          name="jobType"
          placeholder="Job Type (Full-time / Intern)"
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Job Description"
          onChange={handleChange}
          required
        />

        <textarea
          name="requirements"
          placeholder="Requirements"
          onChange={handleChange}
        />

        <button type="submit">
          Post Job
        </button>
      </form>
    </div>
  );
}

export default PostJob;