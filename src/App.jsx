function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f172a, #1e293b)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "#fff",
        fontFamily: "Arial, sans-serif",
        padding: "20px",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          width: "100%",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "60px",
            marginBottom: "20px",
          }}
        >
          🚀 React + Docker
        </h1>

        <p
          style={{
            fontSize: "22px",
            color: "#cbd5e1",
            lineHeight: "1.7",
            marginBottom: "40px",
          }}
        >
          Welcome to your first Dockerized React application.
          This project demonstrates how React can be containerized
          using Docker for consistent development and deployment.
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            flexWrap: "wrap",
            marginBottom: "40px",
          }}
        >
          <div
            style={{
              background: "#1e293b",
              padding: "25px",
              borderRadius: "12px",
              width: "220px",
              boxShadow: "0 10px 20px rgba(0,0,0,0.3)",
            }}
          >
            <h2>⚛️ React</h2>
            <p>Build fast and interactive user interfaces.</p>
          </div>

          <div
            style={{
              background: "#1e293b",
              padding: "25px",
              borderRadius: "12px",
              width: "220px",
              boxShadow: "0 10px 20px rgba(0,0,0,0.3)",
            }}
          >
            <h2>🐳 Docker</h2>
            <p>Containerize your applications for easy deployment.</p>
          </div>

          <div
            style={{
              background: "#1e293b",
              padding: "25px",
              borderRadius: "12px",
              width: "220px",
              boxShadow: "0 10px 20px rgba(0,0,0,0.3)",
            }}
          >
            <h2>⚡ Vite</h2>
            <p>Lightning-fast development with hot module reload.</p>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
          }}
        >
          <button
            style={{
              padding: "15px 35px",
              fontSize: "18px",
              background: "#2563eb",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Get Started
          </button>

          <button
            style={{
              padding: "15px 35px",
              fontSize: "18px",
              background: "transparent",
              color: "#fff",
              border: "2px solid #fff",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;