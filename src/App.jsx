function App() {
  const pageStyle = {
    fontFamily: "Arial, sans-serif",
    minHeight: "100vh",
    margin: 0,
    padding: "2rem",
    backgroundColor: "#f5f5f5",
  };

  const cardStyle = {
    maxWidth: "800px",
    margin: "0 auto",
    backgroundColor: "#ffffff",
    padding: "2rem",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
  };

  const titleStyle = {
    marginBottom: "0.5rem",
  };

  const subtitleStyle = {
    marginBottom: "1.5rem",
    color: "#555",
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h1 style={titleStyle}>Student Portal</h1>
        <p style={subtitleStyle}>
          This project is used to practice future branching and merge conflict resolution.
        </p>

        <p>Currently, no features are implemented on the main branch.</p>
      </div>
    </div>
  );
}

export default App;
