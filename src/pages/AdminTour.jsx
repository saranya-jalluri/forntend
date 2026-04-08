import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"

function AdminTour() {
  const navigate = useNavigate()
  const [tours, setTours] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [newTour, setNewTour] = useState({
    title: "",
    description: "",
    link: ""
  })

  /* 🔥 LOAD TOURS */
  const loadTours = () => {
    fetch("http://localhost:8080/api/tours")
      .then(res => res.json())
      .then(data => setTours(data))
  }

  useEffect(() => {
    loadTours()
  }, [])

  /* ✅ ADD TOUR */
  const addTour = async () => {
    if (!newTour.title || !newTour.link) {
      alert("Enter title and link")
      return
    }

    await fetch("http://localhost:8080/api/tours", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newTour)
    })

    alert("✅ Tour added")

    setNewTour({ title: "", description: "", link: "" })
    setShowModal(false)

    loadTours() // refresh list
  }

  /* ❌ DELETE TOUR */
  const deleteTour = async (id) => {
    if (!window.confirm("Delete this tour?")) return

    await fetch(`http://localhost:8080/api/tours/${id}`, {
      method: "DELETE"
    })

    loadTours()
  }

  return (
    <div style={container}>

      {/* NAV */}
      <div style={nav}>
        <h2>🎥 Admin Tours</h2>
        <button style={btn} onClick={() => navigate("/admin")}>
          ← Back
        </button>
      </div>

      {/* CONTENT */}
      <div style={content}>

        <button style={addBtn} onClick={() => setShowModal(true)}>
          + Add Tour
        </button>

        <div style={grid}>
          {tours.map((t) => (
            <div key={t.id} style={card}>

              <iframe
                src={t.link}
                style={video}
                title={t.title}
                allowFullScreen
              ></iframe>

              <h4>{t.title}</h4>
              <p>{t.description}</p>

              <button
                style={deleteBtn}
                onClick={() => deleteTour(t.id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>

      </div>

      {/* MODAL */}
      {showModal && (
        <div style={overlay}>
          <div style={modal}>
            <h3>Add Tour</h3>

            <input
              style={input}
              placeholder="Title"
              value={newTour.title}
              onChange={e =>
                setNewTour({ ...newTour, title: e.target.value })
              }
            />

            <input
              style={input}
              placeholder="YouTube Embed Link"
              value={newTour.link}
              onChange={e =>
                setNewTour({ ...newTour, link: e.target.value })
              }
            />

            <textarea
              style={input}
              placeholder="Description"
              value={newTour.description}
              onChange={e =>
                setNewTour({ ...newTour, description: e.target.value })
              }
            />

            <div style={{ display: "flex", gap: "10px" }}>
              <button style={addBtn} onClick={addTour}>
                Add
              </button>
              <button style={btn} onClick={() => setShowModal(false)}>
                Cancel
              </button>
            </div>

          </div>
        </div>
      )}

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
  padding: "15px 30px",
  background: "#111",
  borderBottom: "1px solid #d4af37"
}

const content = {
  padding: "30px"
}

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "20px",
  marginTop: "20px"
}

const card = {
  background: "rgba(255,255,255,0.05)",
  padding: "15px",
  borderRadius: "10px"
}

const video = {
  width: "100%",
  height: "180px",
  border: "none",
  borderRadius: "8px"
}

const addBtn = {
  padding: "10px 20px",
  background: "#d4af37",
  border: "none",
  borderRadius: "20px",
  cursor: "pointer"
}

const deleteBtn = {
  marginTop: "10px",
  padding: "6px 12px",
  background: "#8b0000",
  border: "none",
  borderRadius: "10px",
  color: "white",
  cursor: "pointer"
}

const btn = {
  padding: "6px 12px",
  background: "transparent",
  border: "1px solid #d4af37",
  color: "#d4af37",
  borderRadius: "20px"
}

const overlay = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.8)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
}

const modal = {
  background: "#222",
  padding: "30px",
  borderRadius: "15px",
  width: "90%",
  maxWidth: "400px"
}

const input = {
  width: "100%",
  padding: "10px",
  margin: "10px 0",
  borderRadius: "8px",
  border: "1px solid #555",
  background: "#111",
  color: "white"
}

export default AdminTour