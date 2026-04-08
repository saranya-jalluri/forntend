import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { monuments as staticMonuments } from "../data/monuments"

function Explore() {
  const navigate = useNavigate()
  const [data, setData] = useState([])
  const [filter, setFilter] = useState("All")

  useEffect(() => {
    const published = JSON.parse(localStorage.getItem("publishedMonuments")) || []
    setData([...staticMonuments, ...published])
  }, [])

  const locations = ["All", ...new Set(data.map(m => m.location.split(",")[0]))]

  const filtered = filter === "All"
    ? data
    : data.filter(m => m.location.includes(filter))

  return (
    <div style={container}>

      {/* NAV */}
      <div style={nav}>
        <h2>🏛 Explore</h2>
        <button style={btn} onClick={()=>navigate(-1)}>← Back</button>
      </div>

      <div style={content}>

        {/* FILTER */}
        <div style={top}>
          <select value={filter} onChange={(e)=>setFilter(e.target.value)} style={select}>
            {locations.map(l => <option key={l}>{l}</option>)}
          </select>
          <span>{filtered.length} monuments</span>
        </div>

        {/* GRID */}
        <div style={grid}>
          {filtered.map((m,i)=>(
            <div key={i} style={card}>

              {/* ✅ IMAGE REMOVED */}

              <h3>{m.name}</h3>
              <p>📍 {m.location}</p>
              <p style={{opacity:0.7}}>{m.description}</p>

              <div style={actions}>
                <button style={tourBtn} onClick={()=>navigate("/tour")}>
                  Tour
                </button>

                {/* 🔥 BOOK → LOGIN */}
                <button 
                  style={bookBtn} 
                  onClick={()=>navigate("/login")}
                >
                  Book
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

const container={
  position:"fixed",
  top:0,
  left:0,
  width:"100%",
  height:"100%",
  overflowY:"auto",
  background:"#1a1a1a",
  color:"white"
}

const nav={
  display:"flex",
  justifyContent:"space-between",
  padding:"15px",
  background:"#111"
}

const content={padding:"20px"}

const top={
  display:"flex",
  justifyContent:"space-between",
  marginBottom:"20px"
}

const grid={
  display:"grid",
  gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",
  gap:"15px"
}

const card={
  background:"#222",
  padding:"15px",
  borderRadius:"10px",
  textAlign:"center"
}

const actions={
  display:"flex",
  justifyContent:"space-between",
  marginTop:"10px"
}

const btn={
  padding:"6px 12px",
  border:"1px solid #d4af37",
  background:"transparent",
  color:"#d4af37",
  borderRadius:"10px"
}

const tourBtn={
  background:"#d4af37",
  border:"none",
  padding:"6px",
  borderRadius:"10px"
}

const bookBtn={
  background:"#2e8b57",
  border:"none",
  padding:"6px",
  color:"white",
  borderRadius:"10px",
  cursor:"pointer"
}

const select={padding:"6px"}

export default Explore