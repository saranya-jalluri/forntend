import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"

function CreatorDashboard() {
  const navigate = useNavigate()

  const [title, setTitle] = useState("")
  const [location, setLocation] = useState("")
  const [description, setDescription] = useState("")
  const [image, setImage] = useState("")
  const [tourLink, setTourLink] = useState("")
  const [submitted, setSubmitted] = useState([])

  // ✅ LOAD CREATOR SUBMISSIONS FROM BACKEND
  useEffect(() => {
    fetch("http://localhost:8080/api/monuments/pending")
      .then(res => res.json())
      .then(data => setSubmitted(data))
      .catch(err => console.error(err))
  }, [])

  // ✅ ADD MONUMENT TO BACKEND
  const addMonument = async () => {
    if (!title || !description) {
      alert("Fill required fields")
      return
    }

    await fetch("http://localhost:8080/api/monuments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: title,
        location,
        description,
        image: image || "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Gol_Gumbaz.jpg/1280px-Gol_Gumbaz.jpg",
        link: tourLink
      })
    })

    alert("Submitted for approval")

    // 🔥 REFRESH LIST
    fetch("http://localhost:8080/api/monuments/pending")
      .then(res => res.json())
      .then(data => setSubmitted(data))

    setTitle("")
    setLocation("")
    setDescription("")
    setImage("")
    setTourLink("")
  }

  // ✅ DELETE (OPTIONAL BACKEND)
  const deleteMonument = async (id) => {
    await fetch(`http://localhost:8080/api/monuments/${id}`, {
      method: "DELETE"
    })

    setSubmitted(prev => prev.filter(item => item.id !== id))
  }

  return (
    <div style={containerStyle}>

      {/* NAVBAR */}
      <div style={navStyle}>
        <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
          <button style={backBtn} onClick={() => navigate("/")}>← Back</button>
          <h2>🎨 Creator Panel</h2>
        </div>

        <button style={logoutBtn} onClick={() => navigate("/")}>
          Logout
        </button>
      </div>

      {/* CONTENT */}
      <div style={contentStyle}>

        {/* FORM */}
        <div style={formCard}>
          <h3 style={titleStyle}>Submit Monument</h3>

          <input style={input} placeholder="Title *" value={title} onChange={e => setTitle(e.target.value)} />
          <input style={input} placeholder="Location" value={location} onChange={e => setLocation(e.target.value)} />
          <textarea style={{ ...input, height: "100px" }} placeholder="Description *" value={description} onChange={e => setDescription(e.target.value)} />
          <input style={input} placeholder="Image URL" value={image} onChange={e => setImage(e.target.value)} />
          <input style={input} placeholder="YouTube Tour Link" value={tourLink} onChange={e => setTourLink(e.target.value)} />

          <button style={btn} onClick={addMonument}>Submit</button>
        </div>

        {/* LIST */}
        <div style={{ marginTop: "40px" }}>
          <h3 style={titleStyle}>My Submissions</h3>

          <div style={grid}>
            {submitted.map((m) => (
              <div key={m.id} style={card}>
                <img src={m.image} style={img} />
                <h4>{m.name}</h4>
                <p>{m.description}</p>

                <div style={status(m.status)}>{m.status}</div>

                <button style={deleteBtn} onClick={() => deleteMonument(m.id)}>
                  Delete
                </button>
              </div>
            ))}
          </div>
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
  padding: "15px 25px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  borderBottom: "1px solid #d4af37"
}

const contentStyle = {
  padding: "25px",
  width: "100%",
  boxSizing: "border-box"
}

const formCard = {
  maxWidth: "600px",
  padding: "25px",
  background: "rgba(255,255,255,0.05)",
  borderRadius: "12px",
  border: "1px solid rgba(212,175,55,0.3)"
}

const input = {
  width: "100%",
  padding: "12px",
  marginTop: "10px",
  borderRadius: "8px",
  border: "1px solid #d4af37",
  background: "#111",
  color: "white",
  boxSizing: "border-box"
}

const btn = {
  width: "100%",
  marginTop: "15px",
  padding: "12px",
  background: "#d4af37",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer"
}

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "20px"
}

const card = {
  padding: "15px",
  background: "rgba(255,255,255,0.05)",
  borderRadius: "10px"
}

const img = {
  width: "100%",
  height: "150px",
  objectFit: "cover",
  borderRadius: "8px"
}

const status = (s) => ({
  marginTop: "10px",
  padding: "5px 10px",
  borderRadius: "10px",
  background: s === "Approved" ? "green" : s === "Rejected" ? "red" : "#d4af37"
})

const deleteBtn = {
  marginTop: "10px",
  padding: "8px",
  background: "red",
  border: "none",
  borderRadius: "5px",
  color: "white"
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

const titleStyle = {
  color: "#d4af37"
}

export default CreatorDashboard