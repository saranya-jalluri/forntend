import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Register() {
  const navigate = useNavigate()

  const [role, setRole] = useState("")
  const [name, setName] = useState("")
  const [age, setAge] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [extra, setExtra] = useState("")
  const [video, setVideo] = useState("")

  const roles = ["enthusiast", "creator", "guide"]
  const icons = ["🌏", "🎨", "🧭"]

  const handleRegister = async () => {
    if (!role || !email || !name) {
      alert("Fill required fields")
      return
    }

    const user = {
      role,
      name,
      age,
      email,
      phone,
      extra,
      video
    }

    await fetch("http://localhost:8080/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user)
    })

    alert("Registered! Password sent to email")
    navigate("/login")
  }

  return (
    <div style={pageStyle}>

      <div style={overlay}></div>

      <div style={card}>

        <h1 style={title}>Register</h1>

        {/* ROLE */}
        <div style={roleGrid}>
          {roles.map((r, i) => (
            <div
              key={r}
              style={{
                ...roleBox,
                borderColor: role === r ? "#C2A27C" : "#555",
                background: role === r ? "rgba(194,162,124,0.2)" : "transparent"
              }}
              onClick={() => setRole(r)}
            >
              <span style={roleIcon}>{icons[i]}</span>
              <span style={roleText}>{r}</span>
            </div>
          ))}
        </div>

        {/* NAME */}
        <div style={inputGroup}>
          <label style={labelStyle}>Name</label>
          <input style={input} onChange={(e) => setName(e.target.value)} />
        </div>

        {/* AGE */}
        <div style={inputGroup}>
          <label style={labelStyle}>Age</label>
          <input style={input} type="number" onChange={(e) => setAge(e.target.value)} />
        </div>

        {/* EMAIL */}
        <div style={inputGroup}>
          <label style={labelStyle}>Email</label>
          <input style={input} onChange={(e) => setEmail(e.target.value)} />
        </div>

        {/* PHONE */}
        <div style={inputGroup}>
          <label style={labelStyle}>Phone</label>
          <input style={input} onChange={(e) => setPhone(e.target.value)} />
        </div>

        {/* ROLE BASED */}
        {role === "creator" && (
          <div style={inputGroup}>
            <label style={labelStyle}>Skills / Portfolio</label>
            <input style={input} onChange={(e) => setExtra(e.target.value)} />
          </div>
        )}

        {role === "guide" && (
          <div style={inputGroup}>
            <label style={labelStyle}>Experience</label>
            <input style={input} onChange={(e) => setExtra(e.target.value)} />
          </div>
        )}

        {/* VIDEO */}
        {(role === "creator" || role === "guide") && (
          <div style={inputGroup}>
            <label style={labelStyle}>Video Proof (YouTube Link)</label>
            <input style={input} onChange={(e) => setVideo(e.target.value)} />
          </div>
        )}

        {/* BUTTON */}
        <button style={btn} onClick={handleRegister}>
          Register
        </button>

        <button style={homeBtn} onClick={() => navigate("/login")}>
          Back to Login
        </button>

      </div>
    </div>
  )
}

/* SAME STYLES AS LOGIN */

const pageStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  backgroundImage: `url("https://wallpapercave.com/wp/wp6949513.jpg")`,
  backgroundSize: "cover",
  backgroundPosition: "center"
}

const overlay = {
  position: "absolute",
  width: "100%",
  height: "100%",
  background: "rgba(20,15,10,0.75)"
}

const card = {
  width: "100%",
  maxWidth: "450px",
  padding: "40px",
  borderRadius: "24px",
  background: "rgba(30, 20, 10, 0.9)",
  backdropFilter: "blur(18px)",
  border: "1px solid rgba(194,162,124,0.4)",
  boxShadow: "0 20px 60px rgba(0,0,0,0.8)",
  display: "flex",
  flexDirection: "column",
  gap: "14px",
  zIndex: 2
}

const title = {
  color: "#C2A27C",
  fontSize: "26px",
  textAlign: "center"
}

const roleGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "10px"
}

const roleBox = {
  padding: "10px",
  borderRadius: "10px",
  border: "2px solid",
  textAlign: "center",
  cursor: "pointer"
}

const roleIcon = { fontSize: "22px" }

const roleText = {
  fontSize: "12px",
  color: "#C2A27C"
}

const inputGroup = {
  display: "flex",
  flexDirection: "column"
}

const labelStyle = {
  color: "#C2A27C",
  fontSize: "13px"
}

const input = {
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid #555",
  background: "#111",
  color: "white"
}

const btn = {
  padding: "12px",
  borderRadius: "10px",
  background: "#C2A27C",
  border: "none",
  cursor: "pointer"
}

const homeBtn = {
  background: "transparent",
  border: "none",
  color: "#C2A27C",
  cursor: "pointer"
}

export default Register