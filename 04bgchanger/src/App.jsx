import { useState } from "react"

function App() {
  const [color,setcolor]=useState("olive")

  return (
    <>
    <div className="w-full h-screen" style={{ backgroundColor: color }}>
      <button onClick={() => setcolor("red")}>Red</button>
      <button onClick={() => setcolor("blue")}>Blue</button>
      <button onClick={() => setcolor("green")}>Green</button>
    </div>
    </>
  )
}

export default App
   