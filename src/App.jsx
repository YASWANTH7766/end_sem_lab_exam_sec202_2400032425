function App() {
  const pageStyle = {
    fontFamily: "Arial, sans-serif",
    minHeight: "100vh",
    margin: 0,
    padding: "2rem",
    backgroundColor: "#f5f5f5",
  };

  const cardStyle = {
    maxWidth: "900px",
    margin: "0 auto",
    backgroundColor: "#ffffff",
    padding: "2rem",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
  };

  const sectionStyle = {
    marginTop: "2rem",
    paddingTop: "1.5rem",
    borderTop: "1px solid #eee",
  };

<<<<<<< HEAD
  const inputStyle = {
    display: "block",
    width: "100%",
    padding: "0.5rem 0.75rem",
    marginBottom: "0.75rem",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "0.95rem",
  };

  const labelStyle = {
    marginBottom: "0.25rem",
    fontWeight: 600,
  };

  const buttonStyle = {
    padding: "0.6rem 1.2rem",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#2563eb",
    color: "#fff",
    fontWeight: 600,
    cursor: "pointer",
    marginTop: "0.5rem",
=======
  const eventCardStyle = {
    padding: "0.75rem 1rem",
    borderRadius: "8px",
    border: "1px solid #e5e5e5",
    marginBottom: "0.75rem",
  };

  const badgeStyle = {
    display: "inline-block",
    padding: "0.2rem 0.6rem",
    borderRadius: "999px",
    fontSize: "0.75rem",
    backgroundColor: "#e0f2fe",
    color: "#1d4ed8",
    marginLeft: "0.5rem",
>>>>>>> FutureEvent
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h1>Student Portal</h1>
        <p>
          Future features: Course Registration and Event Calendar will be merged from
          separate branches.
        </p>

        <div style={sectionStyle}>
<<<<<<< HEAD
          <h2>Course Registration</h2>
          <p>Students can register for courses using this form.</p>

          <form>
            <div>
              <label style={labelStyle}>Student Name</label>
              <input style={inputStyle} type="text" placeholder="Enter your name" />
            </div>

            <div>
              <label style={labelStyle}>Register Number</label>
              <input style={inputStyle} type="text" placeholder="e.g., 2400032425" />
            </div>

            <div>
              <label style={labelStyle}>Course Code</label>
              <input style={inputStyle} type="text" placeholder="e.g., CS101" />
            </div>

            <div>
              <label style={labelStyle}>Course Title</label>
              <input style={inputStyle} type="text" placeholder="e.g., Data Structures" />
            </div>

            <button type="button" style={buttonStyle}>
              Register Course
            </button>
          </form>
=======
          <h2>Event Calendar</h2>
          <p>Students can view upcoming academic events.</p>

          <div style={eventCardStyle}>
            <strong>Orientation Program</strong>
            <span style={badgeStyle}>01 Dec</span>
            <p>Welcome session for first-year students.</p>
          </div>

          <div style={eventCardStyle}>
            <strong>Mid-Semester Exams</strong>
            <span style={badgeStyle}>15 Dec</span>
            <p>Mid-term examination week.</p>
          </div>

          <div style={eventCardStyle}>
            <strong>Technical Symposium</strong>
            <span style={badgeStyle}>05 Jan</span>
            <p>Department technical fest with project demos and competitions.</p>
          </div>
>>>>>>> FutureEvent
        </div>
      </div>
    </div>
  );
}

export default App;
