import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"

function AdminDashboard() {
  const navigate = useNavigate()
  useEffect(() => {
  fetch("http://localhost:8080/api/monuments/pending")
    .then(res => res.json())
    .then(data => setPending(data))
}, [])

  const [stats, setStats] = useState({
    totalUsers: 0,
    pendingContent: 0,
    publishedContent: 0,
    totalBookings: 0
  })

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("loggedUsers")) || []
    const pending = JSON.parse(localStorage.getItem("pendingMonuments")) || []
    const published = JSON.parse(localStorage.getItem("publishedMonuments")) || []
    const bookings = JSON.parse(localStorage.getItem("guideBookings")) || []

    setStats({
      totalUsers: users.length,
      pendingContent: pending.length,
      publishedContent: published.length + 12,
      totalBookings: bookings.length
    })
  }, [])

  return (
    <div style={containerStyle}>

      {/* NAVBAR */}
      <div style={navStyle}>
        <div>
          <h2>👑 Admin Panel</h2>
          <p style={{ fontSize: "12px", opacity: 0.7, margin: 0 }}>
            Welcome, {localStorage.getItem("username") || "Admin"}
          </p>
        </div>

        <button onClick={() => navigate("/")} style={logoutBtn}>
          Logout
        </button>
      </div>

      {/* CONTENT */}
      <div style={contentStyle}>

        {/* STATS */}
        <div style={statsGrid}>
          <div style={{ ...statCard, borderColor: "#d4af37" }}>
            <div style={statIcon}>👥</div>
            <h3 style={statNumber}>{stats.totalUsers}</h3>
            <p>Total Users</p>
          </div>

          <div style={{ ...statCard, borderColor: "#f4d03f" }}>
            <div style={statIcon}>📝</div>
            <h3 style={statNumber}>{stats.pendingContent}</h3>
            <p>Pending Approvals</p>
          </div>

          <div style={{ ...statCard, borderColor: "#2e8b57" }}>
            <div style={statIcon}>🏛</div>
            <h3 style={statNumber}>{stats.publishedContent}</h3>
            <p>Published Monuments</p>
          </div>

          <div style={{ ...statCard, borderColor: "#4169e1" }}>
            <div style={statIcon}>📅</div>
            <h3 style={statNumber}>{stats.totalBookings}</h3>
            <p>Tour Bookings</p>
          </div>
        </div>

        <h3 style={sectionTitle}>Administrative Controls</h3>

        {/* CARDS */}
        <div style={gridStyle}>

          <div style={cardStyle}>
            <div style={cardIcon}>👥</div>
            <h4>Manage Users</h4>
            <p>View, edit or remove registered users.</p>
            <button style={btnStyle} onClick={() => navigate("/manage-users")}>
              View Users
            </button>
          </div>

          <div style={cardStyle}>
            <div style={cardIcon}>🏛</div>
            <h4>Manage Monuments</h4>
            <p>View and manage all heritage monuments.</p>
            <button style={btnStyle} onClick={() => navigate("/admin-explore")}>
              Manage Content
            </button>
          </div>

          <div style={cardStyle}>
            <div style={cardIcon}>💬</div>
            <h4>Monitor Discussions</h4>
            <p>Approve or remove inappropriate comments.</p>
            <button style={btnStyle} onClick={() => navigate("/admin-discussion")}>
              View Discussions
            </button>
          </div>

          <div style={cardStyle}>
            <div style={cardIcon}>✔</div>
            <h4>Content Approval</h4>
            <p>Review and approve submitted content.</p>
            {stats.pendingContent > 0 && (
              <span style={badge}>{stats.pendingContent} new</span>
            )}
            <button style={btnStyle} onClick={() => navigate("/approval")}>
              Review Submissions
            </button>
          </div>

          

          <div style={cardStyle}>
  <div style={cardIcon}>🧭</div>
  <h4>Guide Bookings</h4>
  <p>View all bookings and assigned guides.</p>

  {/* SHOW BOOKINGS COUNT */}
  

  <button
    style={btnStyle}
    onClick={() => navigate("/admin-bookings")}
  >
    View All Bookings
  </button>
</div>


        </div>

        {/* INFO */}
        <div style={infoSection}>
          <h4 style={{ color: "#d4af37", marginBottom: "15px" }}>💡 Admin Tips</h4>
          <ul style={{ margin: 0, paddingLeft: "20px", lineHeight: "1.8", opacity: 0.8 }}>
            <li>Review pending content daily</li>
            <li>Monitor discussions regularly</li>
            <li>Use "gudia" account for admin access</li>
            <li>Approved content appears in Explore page</li>
          </ul>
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
  fontFamily: "Georgia, serif",
}

const navStyle = {
  backgroundColor: "#111",
  padding: "15px 30px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  borderBottom: "1px solid #d4af37",
}

const logoutBtn = {
  padding: "8px 18px",
  backgroundColor: "#d4af37",
  color: "black",
  border: "none",
  borderRadius: "20px",
  cursor: "pointer",
  fontWeight: "bold",
}

const contentStyle = {
  padding: "30px",
  width: "100%",
  boxSizing: "border-box"
}

const statsGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: "20px",
  marginBottom: "40px"
}

const statCard = {
  background: "rgba(255,255,255,0.05)",
  padding: "20px",
  borderRadius: "12px",
  border: "1px solid",
  textAlign: "center"
}

const statIcon = {
  fontSize: "28px"
}

const statNumber = {
  fontSize: "32px",
  color: "#d4af37"
}

const sectionTitle = {
  marginBottom: "30px",
  fontSize: "24px",
  color: "#d4af37",
  textAlign: "center",
}

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
  gap: "20px",
}

const cardStyle = {
  background: "rgba(255,255,255,0.05)",
  padding: "25px",
  borderRadius: "12px",
  border: "1px solid rgba(212,175,55,0.3)",
  cursor: "pointer",
  transition: "0.3s",
  position: "relative"
}

const cardIcon = {
  fontSize: "30px",
  marginBottom: "10px"
}

const badge = {
  position: "absolute",
  top: "10px",
  right: "10px",
  backgroundColor: "#8b0000",
  color: "white",
  padding: "3px 8px",
  borderRadius: "10px",
  fontSize: "10px"
}

const btnStyle = {
  marginTop: "15px",
  padding: "8px 16px",
  backgroundColor: "#d4af37",
  color: "black",
  border: "none",
  borderRadius: "20px",
  cursor: "pointer"
}

const infoSection = {
  marginTop: "40px",
  background: "rgba(255,255,255,0.05)",
  padding: "20px",
  borderRadius: "12px",
  border: "1px solid rgba(212,175,55,0.3)"
}

export default AdminDashboard