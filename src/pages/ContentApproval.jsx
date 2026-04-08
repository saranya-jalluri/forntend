import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

function ContentApproval() {
  const navigate = useNavigate()
  const [pending, setPending] = useState([])
  const [approved, setApproved] = useState([])

  useEffect(() => {

  // 🔥 GET PENDING FROM BACKEND
  fetch("http://localhost:8080/api/monuments/pending")
    .then(res => res.json())
    .then(data => setPending(data))
    .catch(err => console.error(err))

  // 🔥 GET APPROVED FROM BACKEND
  fetch("http://localhost:8080/api/monuments/approved")
    .then(res => res.json())
    .then(data => setApproved(data))
    .catch(err => console.error(err))

}, [])

  const approve = (i) => {
    const item = pending[i]

    const newItem = {
      id: Date.now(),
      name: item.title,
      location: item.location,
      description: item.description,
      image: item.image,
    }

    const updatedApproved = [...approved, newItem]
    setApproved(updatedApproved)
    localStorage.setItem("publishedMonuments", JSON.stringify(updatedApproved))

    remove(i)
  }

  const remove = (i) => {
    const updated = pending.filter((_, index) => index !== i)
    setPending(updated)
    localStorage.setItem("pendingMonuments", JSON.stringify(updated))
  }

  return (
    <div style={container}>

      {/* NAV */}
      <div style={nav}>
        <h2>✔ Content Approval</h2>
        <button style={btn} onClick={() => navigate("/admin")}>← Back</button>
      </div>

      {/* CONTENT */}
      <div style={content}>

        <div style={stats}>
          <div style={statBox}>
            <h3>{pending.length}</h3>
            <p>Pending</p>
          </div>
          <div style={statBox}>
            <h3>{approved.length}</h3>
            <p>Approved</p>
          </div>
        </div>

        {pending.length === 0 && (
          <div style={empty}>No pending content</div>
        )}

        {pending.map((item, i) => (
          <div key={i} style={card}>

            <img src={item.image} style={img} />

            <div style={{ flex: 1 }}>
              <h3>{item.title}</h3>
              <p>{item.location}</p>
              <p>{item.description}</p>

              <button style={approveBtn} onClick={() => approve(i)}>
                Approve
              </button>

              <button style={rejectBtn} onClick={() => remove(i)}>
                Reject
              </button>
            </div>

          </div>
        ))}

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

const stats = {
  display: "flex",
  gap: "20px",
  marginBottom: "20px"
}

const statBox = {
  background: "#222",
  padding: "15px",
  borderRadius: "10px"
}

const card = {
  display: "flex",
  gap: "20px",
  background: "#222",
  padding: "15px",
  borderRadius: "10px",
  marginBottom: "15px"
}

const img = {
  width: "150px",
  height: "100px",
  objectFit: "cover",
  borderRadius: "8px"
}

const approveBtn = {
  marginRight: "10px",
  padding: "8px 15px",
  background: "green",
  border: "none",
  color: "white",
  borderRadius: "8px",
  cursor: "pointer"
}

const rejectBtn = {
  padding: "8px 15px",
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

const empty = {
  textAlign: "center",
  padding: "40px"
}

export default ContentApproval