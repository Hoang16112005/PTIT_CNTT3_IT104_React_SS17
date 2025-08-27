import React, {useState} from 'react'

export default function Ex3() {
    const[color, setColor] = useState("black");

    const handleChange = () => {
        setColor("red")
    }
  return (
    <div>
        <h1>Exercise 3</h1>
      <p style={{color: color}}>Tiêu đề văn bản</p>
      <button onClick={handleChange}>Thay đổi màu</button>
    </div>
  )
}
