import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

function AdminBookings() {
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
        <h2>🧭 Guide Bookings (Admin View)</h2>
        <button style={btn} onClick={() => navigate("/admin")}>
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
                <h3>👤 {b.name}</h3>
                <span style={status(b.status)}>
                  {b.status}
                </span>
              </div>

              <p>📍 {b.monument}</p>

              {/* 🔥 IMPORTANT */}
              <p style={guideText}>
                🧭 Guide: {b.guideName}
              </p>

              <p>📅 {b.date}</p>
              <p>🕐 {b.time}</p>

              <p>📞 {b.phone}</p>
              <p>📧 {b.email}</p>

              <p style={msg}>
                💬 {b.userMessage}
              </p>

              {b.guideReply && (
                <p style={reply}>
                  ✅ Reply: {b.guideReply}
                </p>
              )}

            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

/* ===== STYLES ===== */

const container = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  overflowY: "auto",
  background: "linear-gradient(to bottom, #1a1a1a, #2c2c2c)",
  color: "white"
}

const nav = {
  display: "flex",
  justifyContent: "space-between",
  padding: "15px 25px",
  background: "#111",
  borderBottom: "1px solid #d4af37"
}

const content = {
  padding: "25px"
}

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "20px"
}

const card = {
  background: "rgba(255,255,255,0.05)",
  padding: "18px",
  borderRadius: "12px",
  border: "1px solid rgba(212,175,55,0.3)"
}

const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center"
}

const status = (s) => ({
  padding: "5px 10px",
  borderRadius: "10px",
  fontSize: "12px",
  background:
    s === "Approved"
      ? "green"
      : s === "Rejected"
      ? "red"
      : "#d4af37",
  color: s === "Pending" ? "black" : "white"
})

const guideText = {
  marginTop: "5px",
  color: "#d4af37",
  fontWeight: "bold"
}

const msg = {
  marginTop: "8px",
  opacity: 0.8,
  fontStyle: "italic"
}

const reply = {
  marginTop: "8px",
  color: "lightgreen"
}

const btn = {
  border: "1px solid #d4af37",
  background: "transparent",
  color: "#d4af37",
  padding: "6px 12px",
  borderRadius: "20px",
  cursor: "pointer"
}

export default AdminBookings