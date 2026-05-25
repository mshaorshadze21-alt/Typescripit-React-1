import { useState } from "react"



export const Input = () => {

    const [input, setInput] = useState("")

    function changeInput(e: React.ChangeEvent<HTMLInputElement>) {
        
        setInput(e.target.value)
    }
  return (
    <div>
        <input value={input} type="text" onChange={(e)=>changeInput(e)}/>
        <h1>{input.length}</h1>
        <button onClick={()=>setInput("")}> clear </button>
    </div>
  )
}
