import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"

function EnthusiastDiscussion() {
  const navigate = useNavigate()

  const [feedback, setFeedback] = useState("")
  const [allFeedbacks, setAllFeedbacks] = useState([])

  /* LOAD EXISTING FEEDBACK */
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("feedbacks")) || []
    setAllFeedbacks(data)
  }, [])

  /* ADD FEEDBACK */
  const submitFeedback = () => {
    if (!feedback.trim()) {
      alert("Please write your feedback")
      return
    }

    const newItem = {
      id: Date.now(),
      message: feedback,
      user: "User",
      time: new Date().toLocaleString()
    }

    const updated = [newItem, ...allFeedbacks]

    localStorage.setItem("feedbacks", JSON.stringify(updated))
    setAllFeedbacks(updated)
    setFeedback("")

    alert("✅ Feedback submitted!")
  }

  return (
    <div style={container}>

      {/* HEADER */}
      <div style={header}>
        <h1>💬 User Feedback</h1>

        <button style={backBtn} onClick={() => navigate("/enthusiast")}>
          ← Back
        </button>
      </div>

      {/* MAIN */}
      <div style={main}>

        {/* INPUT BOX */}
        <div style={inputCard}>
          <h3>Share your experience</h3>

          <textarea
            style={textarea}
            placeholder="Write your feedback about the website..."
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
          />

          <button style={submitBtn} onClick={submitFeedback}>
            Submit Feedback
          </button>
        </div>

        {/* FEEDBACK LIST */}
        <div style={list}>
          {allFeedbacks.length === 0 && (
            <p style={{ opacity: 0.6 }}>No feedback yet</p>
          )}

          {allFeedbacks.map(item => (
            <div key={item.id} style={card}>
              <p style={msg}>{item.message}</p>

              <div style={meta}>
                <span>{item.user}</span>
                <span>{item.time}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

/* ================= STYLES ================= */

const container = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "linear-gradient(135deg,#1a1a1a,#2c2c2c)",
  color: "white",
  display: "flex",
  flexDirection: "column"
}

const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "20px 30px",
  background: "#111",
  borderBottom: "1px solid #d4af37"
}

const backBtn = {
  background: "transparent",
  border: "1px solid #d4af37",
  color: "#d4af37",
  padding: "6px 14px",
  borderRadius: "20px",
  cursor: "pointer"
}

const main = {
  flex: 1,
  display: "flex",
  gap: "20px",
  padding: "20px",
  overflow: "hidden"
}

const inputCard = {
  width: "35%",
  background: "#222",
  padding: "20px",
  borderRadius: "15px",
  display: "flex",
  flexDirection: "column",
  gap: "10px"
}

const textarea = {
  width: "100%",
  height: "150px",
  padding: "12px",
  borderRadius: "10px",
  border: "1px solid #555",
  background: "#111",
  color: "white",
  resize: "none"
}

const submitBtn = {
  padding: "10px",
  background: "#d4af37",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "bold"
}

const list = {
  flex: 1,
  overflowY: "auto",
  paddingRight: "10px"
}

const card = {
  background: "#222",
  padding: "15px",
  borderRadius: "12px",
  marginBottom: "10px"
}

const msg = {
  marginBottom: "10px"
}

const meta = {
  fontSize: "12px",
  display: "flex",
  justifyContent: "space-between",
  opacity: 0.7
}

export default EnthusiastDiscussion