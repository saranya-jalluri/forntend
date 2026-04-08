import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Login() {
  const navigate = useNavigate()

  const [role, setRole] = useState("")
  const [email, setEmail] = useState("")   // ✅ CHANGED
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)

  const roles = ["admin", "enthusiast", "creator", "guide"]
  const icons = ["👑", "🌏", "🎨", "🧭"]

  /* 🔥 BACKEND LOGIN */
  const handleLogin = async () => {
    if (!role) {
      alert("Please select a role")
      return
    }

    if (!email || !password) {
      alert("Enter email and password")
      return
    }

    try {
      const res = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: email,
          password: password
        })
      })

      if (!res.ok) {
        alert("Invalid credentials")
        return
      }

      const user = await res.json()

      // save user
      localStorage.setItem("user", JSON.stringify(user))

      // navigate by role
      navigate(`/${user.role}`)

    } catch (err) {
      console.error(err)
      alert("Server error")
    }
  }

  return (
    <div style={pageStyle}>

      {/* OVERLAY */}
      <div style={overlay}></div>

      <div style={card}>

        <h1 style={title}>Indian Heritage Explorer</h1>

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

        {/* EMAIL */}
        <div style={inputGroup}>
          <label style={labelStyle}>Email</label>
          <input
            style={input}
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* PASSWORD */}
        <div style={inputGroup}>
          <label style={labelStyle}>Password</label>

          <div style={inputWrapper}>
            <input
              style={input}
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <span style={eye} onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>
        </div>

        {/* LOGIN */}
        <div style={inputGroup}>
          <button style={btn} onClick={handleLogin}>
            Login
          </button>
        </div>

        {/* 🔥 REGISTER BUTTON */}
        <button style={homeBtn} onClick={() => navigate("/register")}>
          Register for Role
        </button>

      </div>
    </div>
  )
}

/* ===== STYLES (UNCHANGED) ===== */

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
  maxWidth: "420px",
  padding: "40px 30px",
  borderRadius: "24px",
  background: "rgba(30, 20, 10, 0.9)",
  backdropFilter: "blur(18px)",
  border: "1px solid rgba(194,162,124,0.4)",
  boxShadow: "0 20px 60px rgba(0,0,0,0.8)",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "18px",
  zIndex: 2
}

const title = {
  color: "#C2A27C",
  fontSize: "28px",
  fontWeight: "700",
  textAlign: "center",
  width: "100%"
}

const roleGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)",
  gap: "14px",
  width: "100%",
  justifyItems: "center"
}

const roleBox = {
  width: "75px",
  height: "90px",
  borderRadius: "14px",
  border: "2px solid",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer"
}

const roleIcon = { fontSize: "26px" }

const roleText = {
  fontSize: "12px",
  color: "#C2A27C",
  marginTop: "6px",
  textTransform: "capitalize"
}

const inputGroup = {
  width: "100%",
  display: "flex",
  flexDirection: "column",
  gap: "6px"
}

const labelStyle = {
  color: "#C2A27C",
  fontSize: "14px",
  fontWeight: "500"
}

const input = {
  width: "100%",
  padding: "14px",
  paddingRight: "45px",
  borderRadius: "12px",
  border: "1px solid rgba(194,162,124,0.3)",
  outline: "none",
  background: "rgba(255,255,255,0.08)",
  color: "#f5e6d3",
  fontSize: "14px",
  boxSizing: "border-box"
}

const inputWrapper = {
  width: "100%",
  position: "relative",
  display: "flex",
  alignItems: "center"
}

const eye = {
  position: "absolute",
  right: "12px",
  cursor: "pointer",
  color: "#C2A27C"
}

const btn = {
  width: "100%",
  padding: "14px",
  borderRadius: "12px",
  border: "none",
  background: "linear-gradient(45deg, #8B5E3C, #C2A27C)",
  color: "white",
  fontWeight: "600",
  cursor: "pointer",
  fontSize: "15px"
}

const homeBtn = {
  background: "transparent",
  border: "none",
  color: "#C2A27C",
  cursor: "pointer",
  fontSize: "14px",
  textAlign: "center",
  width: "100%"
}

export default Login