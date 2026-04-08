import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { monuments as staticMonuments } from "../data/monuments"

function AdminExplore() {
  const navigate = useNavigate()
  const [allMonuments, setAllMonuments] = useState([])
  const [viewMode, setViewMode] = useState("all")

  useEffect(() => {
    loadData()
  }, [viewMode])

  const loadData = () => {
    const published = JSON.parse(localStorage.getItem("publishedMonuments")) || []
    const pending = JSON.parse(localStorage.getItem("pendingMonuments")) || []

    let combined = []

    if (viewMode === "all") {
      combined = [...staticMonuments, ...published]
    } 
    else if (viewMode === "pending") {
      combined = pending.map(p => ({
        ...p,
        name: p.title,
        isPending: true
      }))
    } 
    else {
      combined = [...published]
    }

    setAllMonuments(combined)
  }

  /* ✅ APPROVE MONUMENT */
  const approveMonument = (index) => {
    const pending = JSON.parse(localStorage.getItem("pendingMonuments")) || []
    const item = pending[index]

    const published = JSON.parse(localStorage.getItem("publishedMonuments")) || []

    const newItem = {
      id: Date.now(),
      name: item.title,
      location: item.location,
      description: item.description
    }

    localStorage.setItem(
      "publishedMonuments",
      JSON.stringify([...published, newItem])
    )

    const updatedPending = pending.filter((_, i) => i !== index)
    localStorage.setItem("pendingMonuments", JSON.stringify(updatedPending))

    loadData()
    alert("✅ Monument Approved!")
  }

  /* ❌ DELETE MONUMENT */
  const deleteMonument = (name) => {
    if (!window.confirm("Delete this monument?")) return

    let published = JSON.parse(localStorage.getItem("publishedMonuments")) || []
    published = published.filter(m => m.name !== name)

    localStorage.setItem("publishedMonuments", JSON.stringify(published))

    loadData()
  }

  return (
    <div style={container}>

      {/* NAV */}
      <div style={nav}>
        <h2>🏛 Admin Control</h2>
        <button style={btn} onClick={() => navigate("/admin")}>
          ← Back
        </button>
      </div>

      <div style={content}>

        {/* FILTER */}
        <div style={filterBox}>
          <select
            value={viewMode}
            onChange={e => setViewMode(e.target.value)}
            style={select}
          >
            <option value="all">All</option>
            <option value="published">Published</option>
            <option value="pending">Pending</option>
          </select>
        </div>

        {/* GRID */}
        <div style={grid}>
          {allMonuments.map((m, i) => (
            <div key={i} style={card}>

              <h3>{m.name || m.title}</h3>

              <p>
                <strong>📍 Location:</strong> {m.location}
              </p>

              <p>
                <strong>📝 Description:</strong> {m.description}
              </p>

              {/* APPROVE */}
              {m.isPending && (
                <button
                  style={approveBtn}
                  onClick={() => approveMonument(i)}
                >
                  ✅ Approve
                </button>
              )}

              {/* DELETE */}
              {!m.isPending && (
                <button
                  style={deleteBtn}
                  onClick={() => deleteMonument(m.name)}
                >
                  🗑 Delete
                </button>
              )}

            </div>
          ))}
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
  background: "#111"
}

const content = { padding: "20px" }

const filterBox = {
  marginBottom: "20px",
  textAlign: "center"
}

const select = {
  padding: "10px",
  borderRadius: "10px"
}

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "20px"
}

const card = {
  background: "#222",
  padding: "15px",
  borderRadius: "10px",
  display: "flex",
  flexDirection: "column",
  gap: "8px"
}

const approveBtn = {
  marginTop: "10px",
  background: "#2e8b57",
  color: "white",
  border: "none",
  padding: "8px",
  borderRadius: "10px",
  cursor: "pointer"
}

const deleteBtn = {
  marginTop: "10px",
  background: "#8b0000",
  color: "white",
  border: "none",
  padding: "8px",
  borderRadius: "10px",
  cursor: "pointer"
}

const btn = {
  border: "1px solid #d4af37",
  background: "transparent",
  color: "#d4af37",
  padding: "6px 12px",
  borderRadius: "10px"
}

export default AdminExplore