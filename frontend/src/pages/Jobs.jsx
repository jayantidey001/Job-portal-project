function Jobs() {
  const jobs = [
    {
      id: 1,
      title: "MERN Developer",
      company: "Google",
    },
    {
      id: 2,
      title: "React Developer",
      company: "Microsoft",
    },
    {
      id: 3,
      title: "Node Developer",
      company: "Amazon",
    },
  ];

  return (
    <div>
      <h1>Available Jobs</h1>

      {jobs.map((job) => (
        <div
          key={job.id}
          style={{
            border: "1px solid #ccc",
            margin: "10px",
            padding: "10px",
          }}
        >
          <h3>{job.title}</h3>

          <p>{job.company}</p>

          <button>
            View Details
          </button>
        </div>
      ))}
    </div>
  );
}

export default Jobs;