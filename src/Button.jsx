import React from 'react'

const Button = ({color, index, func}) => {
  return (
    <div>
      <button
        key={index}
        style={{background: color}}
        onClick={()=> func(color)}
      >
        {color}
      </button>
    </div>
  )
}

export default Button
