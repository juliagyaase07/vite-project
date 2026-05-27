import React, {useState} from 'react'
import {Link} from 'react-router-dom'
import ReorderIcon from '@mui/icons-material/Reorder';
import '../styles/Navbar.css';

function Navbar() {
  const[openlinks , setOpenLinks] = useState(false)

  const toggleNavbar = () =>{
    setOpenLinks(!openlinks);

  }
  return (
    <div className='navbar'>

      <div className='leftside' id={openlinks ? "open" : "close"}>
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSB1Dr9yCHdIhaJCbTDWEGxiwMovj0HgMxQ7A&s"
          alt="Logo"
          className="logo"
        />
      </div>
      <div className='hiddenLinks' id={openlinks ? "open" : "close"}>
         <Link to = "/"> Home</Link>
        <Link to = "/menu"> Menu</Link>
        <Link to = "/about"> About</Link>
        <Link to = "/contact"> Contact</Link>
      </div>

      <div className='rightside'>
        <Link to = "/"> Home</Link>
        <Link to = "/menu"> Menu</Link>
        <Link to = "/about"> About</Link>
        <Link to = "/contact"> Contact</Link>
        <button onClick={toggleNavbar}>
          <ReorderIcon/>
        </button>

       </div>

    </div>
  );
}

export default Navbar;