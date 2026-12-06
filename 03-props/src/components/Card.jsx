import React from 'react'

const Card = (props) => {
  return (
    <div className='card'>
      <h1>{props.user}</h1>
      <p>Lorem ipsum dolor sit amet.</p>
    </div>
  )
}

export default Card
