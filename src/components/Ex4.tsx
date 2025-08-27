import React, { useState } from 'react'

export default function Toggle() {
    const [text, setText] = useState("none");

    const change=()=>{
        setText(text==="block"?"none":"block" )
    }
    return (
        <div>
            <h1>Exercise 4</h1>
            <button onClick={change}>{text==="block" ? "Ẩn" : "Hiện"}</button>
            <p style={{display: text}}>Tiêu đề văn bản</p>
        </div>
    )
}