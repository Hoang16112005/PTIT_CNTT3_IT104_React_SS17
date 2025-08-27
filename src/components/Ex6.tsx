import React, {useState} from 'react'

export default function Ex6() {
    const [countText, setCountText] = useState(0)
    return (
        <div>
            <h1>Exercise 6</h1>
            <textarea onChange={event => setCountText(event.target.value.length)}></textarea>
            <p>Số kí tự: {countText}</p>
        </div>
    )
}