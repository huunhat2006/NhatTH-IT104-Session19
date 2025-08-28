import React, { useEffect, useRef, useState } from 'react'

const RenderCounterbai3 = () => {
    const [inputValue, setInputValue] = useState('')
    const renderCount = useRef(0);
    
    useEffect(() => {
        renderCount.current +=1;
    })
  return (
    <div>
        <h3>Component Render Counter</h3>
        <label htmlFor="">Input: </label>
        <input type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)}/>
        <p>Component đã render: {renderCount.current} lần</p>
    </div>
  )
}

export default RenderCounterbai3