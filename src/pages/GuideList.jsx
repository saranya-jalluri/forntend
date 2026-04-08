import { useNavigate, useLocation } from "react-router-dom"
import { useEffect, useState } from "react"

function GuideList() {
  const navigate = useNavigate()
  const location = useLocation()
  const monument = location.state?.monument

  const [guides, setGuides] = useState([])

  // 🔥 LOAD GUIDES (FROM LOGIN USERS)
  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("users")) || []

    const guideUsers = users.filter(u => u.role === "guide")

    if (guideUsers.length === 0) {
      // fallback demo
      setGuides([
        { id: 1, name: "Ravi Guide", experience: "5 years" },
        { id: 2, name: "Suresh Guide", experience: "3 years" }
      ])
    } else {
      setGuides(guideUsers)
    }
  }, [])

  return (
    <div style={container}>

      {/* NAVBAR */}
      <div style={nav}>
        <h2>🧭 Available Guides</h2>
        <button style={btn} onClick={() => navigate(-1)}>
          ← Back
        </button>
      </div>

      {/* CONTENT */}
      <div style={content}>

        <h3 style={{ marginBottom: "15px" }}>
          For: {monument?.name}
        </h3>

        {/* GRID */}
        <div style={grid}>
          {guides.map((g, i) => (
            <div key={i} style={card}>

              <h3>{g.name}</h3>
              <p>🧑‍💼 Experience: {g.experience || "N/A"}</p>

              <button
                style={selectBtn}
                onClick={() =>
                  navigate("/book-guide", {
                    state: { guide: g, monument }
                  })
                }
              >
                Select Guide
              </button>

            </div>
          ))}
        </div>

        {guides.length === 0 && (
          <p style={{ textAlign: "center", opacity: 0.6 }}>
            No guides available
          </p>
        )}

      </div>

    </div>
  )
}

/* ===== STYLES (FULL SCREEN + MODERN) ===== */

const container = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  overflowY: "auto",
  background: "#1a1a1a",
  color: "white"
}

const nav = {
  display: "flex",
  justifyContent: "space-between",
  padding: "15px",
  background: "#111",
  borderBottom: "1px solid #d4af37"
}

const content = {
  padding: "20px"
}

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
  gap: "20px"
}

const card = {
  background: "#222",
  padding: "20px",
  borderRadius: "12px",
  textAlign: "center"
}

const selectBtn = {
  marginTop: "10px",
  padding: "8px 15px",
  background: "#d4af37",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer"
}

const btn = {
  padding: "6px 12px",
  background: "transparent",
  border: "1px solid #d4af37",
  color: "#d4af37",
  borderRadius: "20px"
}

export default GuideList