
import React, { useState } from 'react'

export default function About() {

  const [myStyle, setMyStyle] = useState({
    color: 'red',
    backgroundColor: 'blue'
  })

  const [btnText, setbtnText] = useState("Enable dark mode")

  const toggleStyle = () => {

    if (myStyle.color === 'red') {

      setMyStyle({
        color: 'white',
        backgroundColor: 'black',
        border: '2px solid white'
      })

      setbtnText("Enable light mode")

    } else {

      setMyStyle({
        color: 'red',
        backgroundColor: 'blue'
      })

      setbtnText("Enable dark mode")

    }
  }

  return (

    <div className="container" style={myStyle}>

      <h2>About us</h2>

      <div className="accordion">

        <div className="accordion-item">
          <button className="accordion-button" style={myStyle}>
            Accordion Item #1
          </button>
        </div>

        <div className="accordion-item">
          <button className="accordion-button" style={myStyle}>
            Accordion Item #2
          </button>
        </div>

      </div>

      <button
        onClick={toggleStyle}
        className="btn btn-primary my-3"
      >
        {btnText}
      </button>

    </div>

  )
}

