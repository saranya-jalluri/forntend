import { useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"

function BookGuide() {
  const { state } = useLocation()
  const navigate = useNavigate()

  const { guide, monument } = state || {}

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: ""
  })

  const handleSubmit = () => {
    if (!form.name || !form.phone || !form.email) {
      alert("Please fill all required fields")
      return
    }

    const existing =
      JSON.parse(localStorage.getItem("guideBookings")) || []

    const newBooking = {
      ...form,
      monument: monument?.name,
      location: monument?.location,
      date: new Date().toISOString().split("T")[0],
      time: "10:00 AM",
      guideName: guide?.name,
      userMessage: form.message,
      guideReply: "",
      status: "Pending"
    }

    const updated = [...existing, newBooking]

    localStorage.setItem("guideBookings", JSON.stringify(updated))

    alert("Booking sent to guide!")

    navigate("/my-bookings")
  }

  return (
    <div style={container}>

      {/* NAVBAR */}
      <div style={nav}>
        <h2>📝 Book Guide</h2>
        <button style={btn} onClick={() => navigate(-1)}>
          ← Back
        </button>
      </div>

      {/* FORM */}
      <div style={content}>

        <div style={card}>
          <h3 style={{ marginBottom: "10px" }}>
            Guide: {guide?.name}
          </h3>

          <p style={{ marginBottom: "15px", opacity: 0.7 }}>
            Monument: {monument?.name}
          </p>

          {/* INPUTS */}
          <input
            style={input}
            placeholder="Your Name"
            onChange={e =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <input
            style={input}
            placeholder="Phone"
            onChange={e =>
              setForm({ ...form, phone: e.target.value })
            }
          />

          <input
            style={input}
            placeholder="Email"
            onChange={e =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <textarea
            style={textarea}
            placeholder="Your Message"
            onChange={e =>
              setForm({ ...form, message: e.target.value })
            }
          />

          {/* BUTTON */}
          <button style={submitBtn} onClick={handleSubmit}>
            Submit Booking
          </button>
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
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "calc(100% - 60px)",
  padding: "20px"
}

const card = {
  background: "#222",
  padding: "25px",
  borderRadius: "12px",
  width: "100%",
  maxWidth: "400px",
  display: "flex",
  flexDirection: "column",
  gap: "10px"
}

const input = {
  padding: "10px",
  borderRadius: "8px",
  border: "none",
  outline: "none"
}

const textarea = {
  padding: "10px",
  borderRadius: "8px",
  border: "none",
  outline: "none",
  minHeight: "80px"
}

const submitBtn = {
  marginTop: "10px",
  padding: "10px",
  background: "#d4af37",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "bold"
}

const btn = {
  padding: "6px 12px",
  background: "transparent",
  border: "1px solid #d4af37",
  color: "#d4af37",
  borderRadius: "20px"
}

export default BookGuide