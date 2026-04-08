import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

function ManageUsers() {
  const navigate = useNavigate()
  const [users, setUsers] = useState([])

  /* LOAD USERS */
  useEffect(() => {
    let stored = JSON.parse(localStorage.getItem("loggedUsers"))

    if (!stored || stored.length === 0) {
      const demo = [
        { username: "admin", role: "Admin", loginTime: "Today", status: "Active" },
        { username: "rahul123", role: "User", loginTime: "Today", status: "Active" },
        { username: "creator01", role: "Creator", loginTime: "Yesterday", status: "Active" },
      ]
      localStorage.setItem("loggedUsers", JSON.stringify(demo))
      setUsers(demo)
    } else {
      setUsers(stored)
    }
  }, [])

  /* REMOVE USER */
  const removeUser = (i) => {
    const updated = users.map((u, idx) =>
      idx === i ? { ...u, status: "Removed" } : u
    )
    setUsers(updated)
    localStorage.setItem("loggedUsers", JSON.stringify(updated))
  }

  const active = users.filter(u => u.status === "Active").length

  return (
    <div style={container}>

      {/* NAV */}
      <div style={nav}>
        <h2>👥 Users</h2>
        <button style={btn} onClick={()=>navigate("/admin")}>
          ← Back
        </button>
      </div>

      <div style={content}>

        {/* STATS */}
        <div style={stats}>
          <div style={box}>
            <h3>{users.length}</h3>
            <p>Total</p>
          </div>
          <div style={box}>
            <h3>{active}</h3>
            <p>Active</p>
          </div>
        </div>

        {/* LIST */}
        {users.map((u,i)=>(
          <div key={i} style={card}>
            <div style={row}>
              <div>
                <h3>{u.username}</h3>
                <span style={role(u.role)}>{u.role}</span>
              </div>
              <span style={status(u.status)}>{u.status}</span>
            </div>

            <p>Login: {u.loginTime}</p>

            {u.status !== "Removed" && (
              <button style={removeBtn} onClick={()=>removeUser(i)}>
                Remove
              </button>
            )}
          </div>
        ))}

      </div>
    </div>
  )
}

/* ===== NO WHITE GAP FIX ===== */
const container={
  position:"fixed",
  top:0,
  left:0,
  width:"100%",
  height:"100%",
  overflowY:"auto",
  background:"#1a0a12",
  color:"white"
}

const nav={
  display:"flex",
  justifyContent:"space-between",
  padding:"15px",
  background:"#111"
}

const content={padding:"20px"}

const stats={
  display:"flex",
  gap:"10px",
  marginBottom:"20px"
}

const box={
  flex:1,
  background:"#222",
  padding:"15px",
  borderRadius:"10px",
  textAlign:"center"
}

const card={
  background:"#222",
  padding:"15px",
  borderRadius:"10px",
  marginBottom:"10px"
}

const row={
  display:"flex",
  justifyContent:"space-between"
}

const btn={
  border:"1px solid #d4af37",
  background:"transparent",
  color:"#d4af37",
  padding:"5px 10px",
  borderRadius:"10px"
}

const removeBtn={
  background:"#8b0000",
  color:"white",
  border:"none",
  padding:"6px 12px",
  borderRadius:"10px",
  marginTop:"10px"
}

const status=(s)=>({
  background:s==="Active" ? "#2e8b57" : "#8b0000",
  padding:"4px 10px",
  borderRadius:"10px",
  fontSize:"12px"
})

const role=(r)=>({
  fontSize:"12px",
  opacity:0.7
})

export default ManageUsers