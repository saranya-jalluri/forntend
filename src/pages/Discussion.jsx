import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"

function Discussion() {
  const navigate = useNavigate()
  const [name, setName] = useState("")
  const [comment, setComment] = useState("")
  const [comments, setComments] = useState([])

  useEffect(() => {
    const role = localStorage.getItem("role")
    if (role === "admin") navigate("/admin-discussion")

    const stored = JSON.parse(localStorage.getItem("heritageComments")) || []
    setComments(stored)
  }, [navigate])

  const addComment = () => {
    if (!name || !comment) return

    const newC = {
      name,
      comment,
      date: new Date().toLocaleDateString(),
      likes: 0
    }

    const updated = [...comments, newC]
    setComments(updated)
    localStorage.setItem("heritageComments", JSON.stringify(updated))
    setName("")
    setComment("")
  }

  const deleteComment = (i) => {
    const updated = comments.filter((_, index) => index !== i)
    setComments(updated)
    localStorage.setItem("heritageComments", JSON.stringify(updated))
  }

  const likeComment = (i) => {
    const updated = comments.map((c, index) =>
      index === i ? { ...c, likes: c.likes + 1 } : c
    )
    setComments(updated)
    localStorage.setItem("heritageComments", JSON.stringify(updated))
  }

  return (
    <div style={container}>

      {/* NAV */}
      <div style={nav}>
        <h2>💬 Discussion</h2>
        <button style={btn} onClick={() => navigate(-1)}>← Back</button>
      </div>

      {/* CONTENT */}
      <div style={content}>

        {/* FORM */}
        <div style={form}>
          <input
            style={input}
            placeholder="Your Name"
            value={name}
            onChange={e => setName(e.target.value)}
          />

          <textarea
            style={input}
            placeholder="Write your thoughts..."
            value={comment}
            onChange={e => setComment(e.target.value)}
          />

          <button style={postBtn} onClick={addComment}>
            Post
          </button>
        </div>

        {/* COMMENTS */}
        <div style={list}>
          {comments.map((c, i) => (
            <div key={i} style={card}>

              <div style={row}>
                <h4>{c.name}</h4>
                <span>{c.date}</span>
              </div>

              <p>{c.comment}</p>

              <div style={actions}>
                <button style={like} onClick={() => likeComment(i)}>
                  👍 {c.likes}
                </button>

                <button style={del} onClick={() => deleteComment(i)}>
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

/* ===== FULL SCREEN FIX ===== */

const container = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  overflowY: "auto",
  background: "linear-gradient(to bottom,#1a1a1a,#2c2c2c)",
  color: "white"
}

const nav = {
  display: "flex",
  justifyContent: "space-between",
  padding: "15px 30px",
  background: "#111",
  borderBottom: "1px solid #d4af37"
}

const content = {
  padding: "30px"
}

const form = {
  background: "#222",
  padding: "20px",
  borderRadius: "10px",
  marginBottom: "20px"
}

const input = {
  width: "100%",
  padding: "10px",
  marginBottom: "10px",
  borderRadius: "8px",
  border: "1px solid #555",
  background: "#111",
  color: "white"
}

const postBtn = {
  padding: "10px 20px",
  background: "#d4af37",
  border: "none",
  borderRadius: "20px",
  cursor: "pointer"
}

const list = {
  display: "flex",
  flexDirection: "column",
  gap: "15px"
}

const card = {
  background: "#222",
  padding: "15px",
  borderRadius: "10px"
}

const row = {
  display: "flex",
  justifyContent: "space-between"
}

const actions = {
  marginTop: "10px",
  display: "flex",
  gap: "10px"
}

const like = {
  padding: "6px 12px",
  background: "green",
  border: "none",
  color: "white",
  borderRadius: "8px",
  cursor: "pointer"
}

const del = {
  padding: "6px 12px",
  background: "red",
  border: "none",
  color: "white",
  borderRadius: "8px",
  cursor: "pointer"
}

const btn = {
  padding: "6px 12px",
  background: "transparent",
  border: "1px solid #d4af37",
  color: "#d4af37",
  borderRadius: "20px"
}

export default Discussion