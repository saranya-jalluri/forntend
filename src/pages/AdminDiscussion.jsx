import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"

function AdminDiscussion() {
  const navigate = useNavigate()
  const [posts, setPosts] = useState([])

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("discussions")) || []
    setPosts(data)
  }, [])

  const deletePost = (id) => {
    const updated = posts.filter(p => p.id !== id)
    setPosts(updated)
    localStorage.setItem("discussions", JSON.stringify(updated))
  }

  return (
    <div style={container}>

      {/* NAVBAR */}
      <div style={nav}>
        <h2>🛠 Admin Discussions</h2>
        <button style={btn} onClick={() => navigate("/admin")}>
          ← Back
        </button>
      </div>

      {/* CONTENT */}
      <div style={content}>

        {posts.length === 0 && (
          <p style={{ opacity: 0.6 }}>No discussions yet</p>
        )}

        {posts.map(p => (
          <div key={p.id} style={card}>
            <p style={message}>{p.message}</p>

            <div style={footer}>
              <small>{p.user} • {p.time}</small>

              <button
                style={deleteBtn}
                onClick={() => deletePost(p.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}

      </div>

    </div>
  )
}

/* ===== FULL SCREEN STYLES ===== */

const container = {
  position: "fixed",     // ✅ FULL SCREEN FIX
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  display: "flex",
  flexDirection: "column",
  background: "linear-gradient(to bottom,#1a1a1a,#2c2c2c)",
  color: "white"
}

const nav = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "15px 30px",
  background: "#111",
  borderBottom: "1px solid #d4af37"
}

const content = {
  flex: 1,                     // ✅ TAKE FULL SPACE
  overflowY: "auto",           // ✅ SCROLL ONLY HERE
  padding: "20px 30px"
}

const card = {
  background: "#222",
  padding: "15px",
  borderRadius: "12px",
  marginBottom: "15px",
  boxShadow: "0 5px 15px rgba(0,0,0,0.5)"
}

const message = {
  marginBottom: "10px",
  fontSize: "14px"
}

const footer = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  fontSize: "12px",
  opacity: 0.8
}

const deleteBtn = {
  background: "#8b0000",
  color: "white",
  border: "none",
  padding: "6px 12px",
  borderRadius: "8px",
  cursor: "pointer"
}

const btn = {
  background: "transparent",
  border: "1px solid #d4af37",
  color: "#d4af37",
  padding: "6px 12px",
  borderRadius: "10px",
  cursor: "pointer"
}

export default AdminDiscussion