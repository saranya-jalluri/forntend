import { useState } from "react"

function AddMonument() {
  const [data, setData] = useState({
    name: "",
    location: "",
    image: ""
  })

  const handleSubmit = async () => {
    if (!data.name || !data.location) {
      alert("Fill all fields")
      return
    }

    try {
      await fetch("http://localhost:8080/api/monuments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      })

      alert("✅ Sent for approval")

      setData({ name: "", location: "", image: "" })

    } catch (err) {
      console.error(err)
      alert("❌ Error sending data")
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Monument</h2>

      <input
        placeholder="Title"
        value={data.name}
        onChange={(e)=>setData({...data,name:e.target.value})}
      />

      <input
        placeholder="Location"
        value={data.location}
        onChange={(e)=>setData({...data,location:e.target.value})}
      />

      <input
        placeholder="Image URL"
        value={data.image}
        onChange={(e)=>setData({...data,image:e.target.value})}
      />

      <br /><br />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  )
}

export default AddMonument