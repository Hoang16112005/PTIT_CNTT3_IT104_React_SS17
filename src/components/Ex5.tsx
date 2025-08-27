import React, { useState } from 'react'

export default function Ex5() {
    const [name, setName] = useState<string>('')
    return (
        <div>
            <h1>Exercise 5</h1>
            <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder='Nhập nội dung'/>
            <p>{name}</p>
        </div>
    )
}