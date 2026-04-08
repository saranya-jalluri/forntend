import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"

function EnthusiastExplore() {
  const navigate = useNavigate()

  const [monuments, setMonuments] = useState([])
  const [favorites, setFavorites] = useState([])
  const [filter, setFilter] = useState("All")
  const [search, setSearch] = useState("")
  const [showFav, setShowFav] = useState(false)

  useEffect(() => {
    fetch("http://localhost:8080/api/monuments/approved")
      .then(res => res.json())
      .then(data => {
        if (!data || data.length === 0) {
          setMonuments([
            { id: 1, name: "Taj Mahal", location: "Agra", description: "Famous monument" },
            { id: 2, name: "Charminar", location: "Hyderabad", description: "Historic place" },
            { id: 3, name: "Red Fort", location: "Delhi", description: "Historic fort" }
          ])
        } else {
          setMonuments(data)
        }
      })

    const fav = JSON.parse(localStorage.getItem("userFavorites")) || []
    setFavorites(fav)
  }, [])

  // 📍 FILTER + SEARCH + FAVORITES
  const locations = ["All", ...new Set(monuments.map(m => m.location))]

  let filtered = monuments

  if (filter !== "All") {
    filtered = filtered.filter(m => m.location === filter)
  }

  if (search) {
    filtered = filtered.filter(m =>
      m.name.toLowerCase().includes(search.toLowerCase())
    )
  }

  if (showFav) {
    filtered = filtered.filter(m => favorites.includes(m.name))
  }

  // ❤️ FAVORITE
  const toggleFav = (name) => {
    const updated = favorites.includes(name)
      ? favorites.filter(f => f !== name)
      : [...favorites, name]

    setFavorites(updated)
    localStorage.setItem("userFavorites", JSON.stringify(updated))
  }

  const handleBooking = (monument) => {
    navigate("/guides", { state: { monument } })
  }

  return (
    <div style={container}>

      {/* NAV */}
      <div style={nav}>
        <h2>🏛 Explore</h2>
        <button style={btn} onClick={() => navigate("/enthusiast")}>
          ← Back
        </button>
      </div>

      {/* CONTENT */}
      <div style={content}>

        {/* 🔍 SEARCH */}
        <input
          style={searchBox}
          placeholder="Search monuments..."
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* FILTER ROW */}
        <div style={top}>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            style={select}
          >
            {locations.map((l, i) => (
              <option key={i}>{l}</option>
            ))}
          </select>

          <button
            style={favToggle}
            onClick={() => setShowFav(!showFav)}
          >
            {showFav ? "Show All" : "❤️ Favorites"}
          </button>
        </div>

        {/* FEATURED */}
        <h3 style={{ margin: "10px 0" }}>⭐ Featured</h3>
        <div style={featuredRow}>
          {monuments.slice(0, 3).map((m) => (
            <div key={m.id} style={featuredCard}>
              {m.name}
            </div>
          ))}
        </div>

        {/* GRID */}
        <h3 style={{ marginTop: "20px" }}>All Monuments</h3>
        <div style={grid}>
          {filtered.map((m) => (
            <div key={m.id} style={card}>

              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <button style={favBtn} onClick={() => toggleFav(m.name)}>
                  {favorites.includes(m.name) ? "❤️" : "🤍"}
                </button>
              </div>

              <h3>{m.name}</h3>
              <p>📍 {m.location}</p>
              <p style={{ opacity: 0.7 }}>{m.description}</p>

              <div style={row}>
                <button style={tourBtn} onClick={() => navigate("/tour")}>
                  Tour
                </button>

                <button style={bookBtn} onClick={() => handleBooking(m)}>
                  Book Guide
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

/* ===== EXTRA STYLES ===== */

const searchBox = {
  width: "100%",
  padding: "10px",
  borderRadius: "10px",
  marginBottom: "15px",
  border: "none"
}

const featuredRow = {
  display: "flex",
  gap: "10px",
  overflowX: "auto"
}

const featuredCard = {
  minWidth: "120px",
  background: "#333",
  padding: "10px",
  borderRadius: "10px",
  textAlign: "center"
}

const favToggle = {
  padding: "6px 10px",
  background: "#d4af37",
  border: "none",
  borderRadius: "10px"
}

/* keep your existing styles below */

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

const content = {
  padding: "20px"
}

const top = {
  display: "flex",
  justifyContent: "space-between",
  marginBottom: "20px"
}

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
  gap: "20px"
}

const card = {
  background: "#222",
  padding: "15px",
  borderRadius: "12px"
}

const favBtn = {
  background: "black",
  border: "none",
  borderRadius: "50%",
  width: "35px",
  height: "35px",
  color: "white",
  cursor: "pointer"
}

const row = {
  display: "flex",
  justifyContent: "space-between",
  marginTop: "10px"
}

const tourBtn = {
  padding: "6px 12px",
  background: "#d4af37",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer"
}

const bookBtn = {
  padding: "6px 12px",
  background: "green",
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

const select = {
  padding: "6px",
  borderRadius: "6px"
}

export default EnthusiastExplore