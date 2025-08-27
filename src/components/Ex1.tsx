import React, {useState} from 'react'

export default function Ex1() {

    const [name, setName] = useState<string>("Ngô Xuân Hoàng")
  return (
    <div>
        <h1>Ex1</h1>
      <p>Tên của tôi là: {name}</p>
    </div>
  )
}
