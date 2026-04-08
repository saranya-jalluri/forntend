import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"

function EnthusiastDashboard() {
  const navigate = useNavigate()
  const [myBookings, setMyBookings] = useState([])

  useEffect(() => {
    const bookings = JSON.parse(localStorage.getItem("userBookings")) || []
    setMyBookings(bookings)
  }, [])

  const getStatusStyle = (status) => {
    if (status === "Approved") return { backgroundColor: "#2e8b57" }
    if (status === "Rejected") return { backgroundColor: "#8b0000" }
    return { backgroundColor: "#d4af37", color: "black" }
  }

  return (
    <div style={containerStyle}>

      {/* NAVBAR */}
      <div style={navStyle}>
        <h2>🌏 Cultural Enthusiast Panel</h2>
        <button onClick={() => navigate("/")} style={logoutBtn}>
          Logout
        </button>
      </div>

      {/* CONTENT */}
      <div style={contentStyle}>

        <h3 style={sectionTitle}>Explore India's Timeless Heritage</h3>

        {/* FEATURE CARDS */}
        <div style={gridStyle}>
          <div style={cardStyle}>
            <h4>🏛 Explore Monuments</h4>
            <p>Discover sacred temples and wonders.</p>
            <button style={btnStyle} onClick={() => navigate("/enthusiast-explore")}>
              Explore
            </button>
          </div>

          

          <div style={cardStyle}>
            <h4>💬 Discussion Forum</h4>
            <p>Share knowledge & discussions.</p>
            <button style={btnStyle} onClick={() => navigate("/enthusiast-discussion")}>
    💬 Discussion
  </button>
          </div>
        </div>

        {/* BOOKINGS */}
        <div style={{ marginTop: "50px" }}>
          <h3 style={sectionTitle}>📅 My Bookings</h3>

          {myBookings.length === 0 ? (
            <div style={emptyState}>
              <p>No bookings yet</p>
              <button style={btnStyle} onClick={() => navigate("/explore")}>
                Browse
              </button>
            </div>
          ) : (
            <div style={bookingGrid}>
              {myBookings.map((b, i) => (
                <div key={i} style={bookingCard}>
                  <div style={bookingHeader}>
                    <h4 style={{ color: "#d4af37" }}>{b.monument}</h4>
                    <span style={{ ...statusBadge, ...getStatusStyle(b.status) }}>
                      {b.status}
                    </span>
                  </div>

                  <p>📍 {b.location}</p>
                  <p>📅 {b.date}</p>
                  <p>🕐 {b.time}</p>
                  <p>📞 {b.phone}</p>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

/* ===== STYLES ===== */

const containerStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  overflowY: "auto",
  background: "linear-gradient(to bottom, #1a1a1a, #2c2c2c)",
  color: "white",
  fontFamily: "Georgia, serif"
}

const navStyle = {
  backgroundColor: "#111",
  padding: "15px 30px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  borderBottom: "1px solid #d4af37"
}

const contentStyle = {
  padding: "30px",
  width: "100%",
  boxSizing: "border-box"
}

const sectionTitle = {
  marginBottom: "30px",
  fontSize: "24px",
  color: "#d4af37",
  textAlign: "center"
}

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "20px"
}

const cardStyle = {
  background: "rgba(255,255,255,0.05)",
  padding: "25px",
  borderRadius: "12px",
  border: "1px solid rgba(212,175,55,0.3)",
  textAlign: "center"
}

const btnStyle = {
  marginTop: "15px",
  padding: "10px 20px",
  backgroundColor: "#d4af37",
  color: "black",
  border: "none",
  borderRadius: "25px",
  cursor: "pointer"
}

const logoutBtn = {
  padding: "8px 18px",
  backgroundColor: "#d4af37",
  color: "black",
  border: "none",
  borderRadius: "20px",
  cursor: "pointer"
}

const emptyState = {
  textAlign: "center",
  padding: "40px",
  background: "rgba(255,255,255,0.05)",
  borderRadius: "12px"
}

const bookingGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "20px"
}

const bookingCard = {
  background: "rgba(255,255,255,0.05)",
  padding: "20px",
  borderRadius: "12px",
  border: "1px solid rgba(212,175,55,0.3)"
}

const bookingHeader = {
  display: "flex",
  justifyContent: "space-between",
  marginBottom: "10px"
}

const statusBadge = {
  padding: "5px 10px",
  borderRadius: "12px",
  fontSize: "12px"
}

export default EnthusiastDashboard