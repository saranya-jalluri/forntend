import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"

function EnthusiastTour() {
  const navigate = useNavigate()
  const [tours, setTours] = useState([])
  const [selected, setSelected] = useState(null)
  const [comments, setComments] = useState([])
  const [text, setText] = useState("")

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("virtualTours")) || []
    setTours(data)

    const c = JSON.parse(localStorage.getItem("tourComments")) || []
    setComments(c)
  }, [])

  const watch = (t) => {
    setSelected(t)
  }

  const addComment = () => {
    if (!text.trim()) return

    const c = {
      user: localStorage.getItem("username") || "User",
      text,
      tour: selected.title,
      date: new Date().toLocaleDateString()
    }

    const updated = [...comments, c]
    setComments(updated)
    localStorage.setItem("tourComments", JSON.stringify(updated))
    setText("")
  }

  const getComments = () =>
    comments.filter(c => c.tour === selected?.title)

  return (
    <div style={container}>

      {/* NAV */}
      <div style={nav}>
        <h2>🎥 Virtual Tours</h2>
        <button style={btn} onClick={() => navigate("/enthusiast")}>
          ← Back
        </button>
      </div>

      <div style={content}>

        {selected ? (
          <div style={player}>

            <button style={btn} onClick={() => setSelected(null)}>
              ← Back
            </button>

            <h2>{selected.title}</h2>

            <iframe
              src={selected.link}
              style={video}
              allowFullScreen
            />

            {/* COMMENTS */}
            <div style={commentBox}>
              <textarea
                style={input}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Write comment..."
              />
              <button style={postBtn} onClick={addComment}>
                Post
              </button>
            </div>

            {getComments().map((c, i) => (
              <div key={i} style={comment}>
                <b>{c.user}</b>
                <p>{c.text}</p>
              </div>
            ))}

          </div>
        ) : (
          <div style={grid}>
            {tours.map((t, i) => (
              <div key={i} style={card}>
                <img
                  src={`https://img.youtube.com/vi/${t.link.split("/").pop()}/hqdefault.jpg`}
                  style={img}
                />
                <h3>{t.title}</h3>
                <button style={watchBtn} onClick={() => watch(t)}>
                  ▶ Watch
                </button>
              </div>
            ))}
          </div>
        )}

      </div>

    </div>
  )
}

/* ===== FIXED FULL SCREEN ===== */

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

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
  gap: "20px"
}

const card = {
  background: "#222",
  padding: "15px",
  borderRadius: "12px",
  textAlign: "center"
}

const img = {
  width: "100%",
  height: "150px",
  objectFit: "cover",
  borderRadius: "10px"
}

const watchBtn = {
  marginTop: "10px",
  padding: "8px",
  background: "#d4af37",
  border: "none",
  borderRadius: "10px"
}

const btn = {
  padding: "6px 12px",
  border: "1px solid #d4af37",
  background: "transparent",
  color: "#d4af37",
  borderRadius: "20px"
}

const player = {
  maxWidth: "800px",
  margin: "auto"
}

const video = {
  width: "100%",
  height: "400px",
  border: "none",
  borderRadius: "10px",
  margin: "20px 0"
}

const commentBox = {
  display: "flex",
  gap: "10px"
}

const input = {
  flex: 1,
  padding: "10px",
  borderRadius: "10px",
  border: "none"
}

const postBtn = {
  padding: "10px",
  background: "#d4af37",
  border: "none",
  borderRadius: "10px"
}

const comment = {
  marginTop: "10px",
  padding: "10px",
  background: "#333",
  borderRadius: "10px"
}

export default EnthusiastTour