import React from 'react'
import {Link} from 'react-router-dom';
import BannerImage from "../assets/image.png"
import '../styles/Home.css'
function Home() {

  return (
    <div className='Home' style={{backgroundImage: `url(${BannerImage})`}}>
      <div className='headerContainer'>
        <h1>JULIA'S BOOK HAVEN</h1>
        <p>Where stories come to life</p>
        < Link to= "/menu">
        <button> ORDER NOW!</button>
        </Link>

      </div>
      
    </div>
  )
}

export default Home
