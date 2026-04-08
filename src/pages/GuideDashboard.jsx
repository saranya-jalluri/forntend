import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"

function GuideDashboard() {
  const navigate = useNavigate()
  const [bookings, setBookings] = useState([])
  const [filter, setFilter] = useState("All")
  const [tempMsg, setTempMsg] = useState({})

  useEffect(() => {
    let stored = JSON.parse(localStorage.getItem("guideBookings"))

    if (!stored || stored.length === 0) {
      const demo = [
        {
          name: "Rahul Sharma",
          monument: "Taj Mahal",
          location: "Agra",
          date: "2026-03-10",
          time: "09:00 AM",
          phone: "9876543210",
          email: "rahul@gmail.com",
          userMessage: "I want a sunrise tour.",
          guideReply: "",
          status: "Pending"
        },
        {
          name: "Ananya Reddy",
          monument: "Charminar",
          location: "Hyderabad",
          date: "2026-03-15",
          time: "02:00 PM",
          phone: "9876543211",
          email: "ananya@gmail.com",
          userMessage: "Family trip guidance needed.",
          guideReply: "",
          status: "Approved"
        }
      ]
      localStorage.setItem("guideBookings", JSON.stringify(demo))
      setBookings(demo)
    } else {
      setBookings(stored)
    }
  }, [])

  const filtered =
    filter === "All"
      ? bookings
      : bookings.filter((b) => b.status === filter)

  // ✅ APPROVE / REJECT (TOGGLE ALLOWED)
  const handleAction = (i, status) => {
    const updated = bookings.map((b, index) =>
      index === i
        ? {
            ...b,
            status,
            guideReply:
              tempMsg[i] ||
              b.guideReply ||
              (status === "Approved"
                ? "Your booking has been approved."
                : "Sorry, your booking was rejected.")
          }
        : b
    )

    setBookings(updated)
    localStorage.setItem("guideBookings", JSON.stringify(updated))
    setTempMsg({ ...tempMsg, [i]: "" })
  }

  // ✅ SEND MESSAGE ONLY
  const sendMessage = (i) => {
    if (!tempMsg[i]) return

    const updated = bookings.map((b, index) =>
      index === i
        ? { ...b, guideReply: tempMsg[i] }
        : b
    )

    setBookings(updated)
    localStorage.setItem("guideBookings", JSON.stringify(updated))
    setTempMsg({ ...tempMsg, [i]: "" })
  }

  const deleteBooking = (i) => {
    const updated = bookings.filter((_, index) => index !== i)
    setBookings(updated)
    localStorage.setItem("guideBookings", JSON.stringify(updated))
  }

  return (
    <div style={containerStyle}>

      {/* NAVBAR */}
      <div style={navStyle}>
        <div style={{ display: "flex", gap: "15px" }}>
          <button style={backBtn} onClick={() => navigate("/")}>
            ← Back
          </button>
          <h2>🧭 Guide Panel</h2>
        </div>

        <button style={logoutBtn} onClick={() => navigate("/")}>
          Logout
        </button>
      </div>

      {/* CONTENT */}
      <div style={contentStyle}>

        {/* FILTER */}
        <div style={filterBox}>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            style={select}
          >
            <option>All</option>
            <option>Pending</option>
            <option>Approved</option>
            <option>Rejected</option>
          </select>
        </div>

        {/* BOOKINGS */}
        <div style={grid}>
          {filtered.map((b, i) => (
            <div key={i} style={card}>

              {/* HEADER */}
              <div style={header}>
                <h4>{b.name}</h4>
                <span style={status(b.status)}>{b.status}</span>
              </div>

              {/* DETAILS */}
              <p>📍 {b.monument}, {b.location}</p>
              <p>📅 {b.date}</p>
              <p>🕐 {b.time}</p>
              <p>📞 {b.phone}</p>
              <p>📧 {b.email}</p>

              {/* USER MESSAGE */}
              <p style={{ marginTop: "10px", fontStyle: "italic" }}>
                💬 User: {b.userMessage}
              </p>

              {/* MESSAGE BOX */}
              <textarea
                placeholder="Type your message..."
                value={tempMsg[i] || ""}
                onChange={(e) =>
                  setTempMsg({
                    ...tempMsg,
                    [i]: e.target.value
                  })
                }
                style={textarea}
              />

              <button style={sendBtn} onClick={() => sendMessage(i)}>
                Send Message
              </button>

              {/* SHOW REPLY */}
              {b.guideReply && (
                <p style={replyText}>
                  ✅ You: {b.guideReply}
                </p>
              )}

              {/* ACTIONS (ALWAYS AVAILABLE) */}
              <div style={{ marginTop: "10px" }}>

                <button
                  style={{
                    ...approveBtn,
                    opacity: b.status === "Approved" ? 0.6 : 1
                  }}
                  onClick={() => handleAction(i, "Approved")}
                >
                  ✅ Approve
                </button>

                <button
                  style={{
                    ...rejectBtn,
                    opacity: b.status === "Rejected" ? 0.6 : 1
                  }}
                  onClick={() => handleAction(i, "Rejected")}
                >
                  ❌ Reject
                </button>

                <button
                  style={deleteBtn}
                  onClick={() => deleteBooking(i)}
                >
                  Delete
                </button>

              </div>

            </div>
          ))}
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
  color: "white"
}

const navStyle = {
  background: "#111",
  padding: "15px 30px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  borderBottom: "1px solid #d4af37"
}

const contentStyle = {
  padding: "30px"
}

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "20px"
}

const card = {
  background: "rgba(255,255,255,0.05)",
  padding: "20px",
  borderRadius: "12px"
}

const header = {
  display: "flex",
  justifyContent: "space-between"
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

const textarea = {
  width: "100%",
  marginTop: "10px",
  padding: "8px",
  borderRadius: "8px"
}

const sendBtn = {
  marginTop: "5px",
  padding: "6px",
  background: "#d4af37",
  border: "none",
  borderRadius: "6px"
}

const replyText = {
  marginTop: "5px",
  color: "#d4af37"
}

const approveBtn = {
  marginRight: "5px",
  padding: "6px",
  background: "green",
  border: "none",
  color: "white"
}

const rejectBtn = {
  marginRight: "5px",
  padding: "6px",
  background: "red",
  border: "none",
  color: "white"
}

const deleteBtn = {
  padding: "6px",
  background: "#444",
  border: "none",
  color: "white"
}

const filterBox = {
  marginBottom: "20px",
  textAlign: "center"
}

const select = {
  padding: "10px",
  borderRadius: "10px"
}

const backBtn = {
  border: "1px solid #d4af37",
  background: "transparent",
  color: "#d4af37",
  padding: "6px 12px",
  borderRadius: "20px"
}

const logoutBtn = {
  background: "#d4af37",
  border: "none",
  padding: "6px 15px",
  borderRadius: "20px"
}

export default GuideDashboard