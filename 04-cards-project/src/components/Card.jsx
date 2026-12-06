import React from 'react'
import {Bookmark} from 'lucide-react'

const Card = (props) => {
  return (
    <div className="card">
        <div className="top">
          <img src="https://imgs.search.brave.com/3sY6KThnZN9VQ_ktM4IutJHbw0gvn8aDKlULomfo76Y/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2JhLzg2/L2RkL2JhODZkZGEy/MmFjZmI5MWFmMzIx/M2I3Y2ZiYzdhYmI2/LmpwZw" alt=""/>
          <button>Save <Bookmark/></button>
        </div>
        <div className="center">
          <h3>{props.company} <span> 5 Days ago</span></h3>
          <h2>Senior UI/UX Designer</h2>
          <div>
            <h4>Part Time</h4>
            <h4>Senior Level</h4>
          </div>
        </div>
        <div className="bottom">
              <div>
                <h3>$120/hr</h3>
                <p>Mumbai,Marharastra</p>
              </div>
              <button>Apply Now</button>
            </div>
      </div>
  )
}

export default Card
