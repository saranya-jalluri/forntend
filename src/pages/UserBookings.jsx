import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

function UserBookings() {
  const [bookings, setBookings] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const data =
      JSON.parse(localStorage.getItem("guideBookings")) || []
    setBookings(data)
  }, [])

  return (
    <div style={container}>

      {/* NAVBAR */}
      <div style={nav}>
        <h2>📖 My Bookings</h2>
        <button style={btn} onClick={() => navigate("/enthusiast")}>
          ← Back
        </button>
      </div>

      {/* CONTENT */}
      <div style={content}>

        {bookings.length === 0 && (
          <p style={{ textAlign: "center", opacity: 0.6 }}>
            No bookings yet
          </p>
        )}

        {/* GRID */}
        <div style={grid}>
          {bookings.map((b, i) => (
            <div key={i} style={card}>

              {/* HEADER */}
              <div style={header}>
                <h3>{b.monument}</h3>
                <span style={status(b.status)}>
                  {b.status}
                </span>
              </div>

              {/* DETAILS */}
              <p>📍 {b.location}</p>
              <p>🧭 Guide: {b.guideName}</p>

              {/* USER MESSAGE */}
              <p style={userMsg}>
                💬 You: {b.userMessage}
              </p>

              {/* GUIDE REPLY */}
              {b.guideReply && (
                <p style={guideMsg}>
                  🧭 Guide: {b.guideReply}
                </p>
              )}

            </div>
          ))}
        </div>

      </div>

    </div>
  )
}

/* ===== STYLES (MATCH EXPLORE) ===== */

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
  padding: "15px",
  borderRadius: "12px"
}

const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center"
}

const status = (s) => ({
  padding: "5px 10px",
  borderRadius: "10px",
  background:
    s === "Approved"
      ? "green"
      : s === "Rejected"
      ? "red"
      : "#d4af37",
  color: s === "Pending" ? "black" : "white"
})

const userMsg = {
  marginTop: "10px",
  fontStyle: "italic",
  opacity: 0.8
}

const guideMsg = {
  marginTop: "8px",
  color: "#d4af37",
  fontWeight: "bold"
}

const btn = {
  padding: "6px 12px",
  background: "transparent",
  border: "1px solid #d4af37",
  color: "#d4af37",
  borderRadius: "20px"
}

export default UserBookings