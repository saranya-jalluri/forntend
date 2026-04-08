import { useNavigate } from "react-router-dom"

function VirtualTour() {
  const navigate = useNavigate()

  const tours = [
    {
      title: "Taj Mahal Virtual Tour",
      link: "https://www.youtube.com/embed/49HTIoCccDY"
    },
    {
      title: "Hampi Temple Tour",
      link: "https://www.youtube.com/embed/0GZSfBuhf6Y"
    }
  ]

  return (
    <div style={container}>

      {/* NAVBAR */}
      <div style={nav}>
        <h2>🎥 Virtual Tours</h2>
        <button onClick={() => navigate(-1)} style={backBtn}>
          ← Back
        </button>
      </div>

      <div style={content}>

        <h2 style={title}>Explore Virtual Tours</h2>

        <div style={grid}>
          {tours.map((tour, index) => (
            <div key={index} style={card}>

              <h3 style={cardTitle}>{tour.title}</h3>

              <div style={videoWrapper}>
                <iframe
                  src={tour.link}
                  title={tour.title}
                  style={iframe}
                  allowFullScreen
                />
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

/* ===== FULLSCREEN FIX (NO WHITE GAP) ===== */
const container = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  overflowY: "auto",
  background: "#1a1a1a",
  color: "white",
  fontFamily: "Georgia, serif"
}

const nav = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "15px 20px",
  background: "#111",
  borderBottom: "1px solid #d4af37"
}

const content = {
  padding: "20px"
}

const title = {
  textAlign: "center",
  marginBottom: "30px",
  color: "#d4af37"
}

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "20px"
}

const card = {
  background: "#222",
  padding: "15px",
  borderRadius: "12px",
  border: "1px solid rgba(212,175,55,0.3)",
  transition: "0.3s"
}

const cardTitle = {
  color: "#d4af37",
  marginBottom: "10px"
}

/* FIXED RESPONSIVE VIDEO */
const videoWrapper = {
  position: "relative",
  paddingBottom: "56.25%", // 16:9 ratio
  height: 0,
  overflow: "hidden",
  borderRadius: "10px"
}

const iframe = {
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  border: "none"
}

const backBtn = {
  border: "1px solid #d4af37",
  background: "transparent",
  color: "#d4af37",
  padding: "6px 12px",
  borderRadius: "10px",
  cursor: "pointer"
}

export default VirtualTour