import React from 'react'

function Navbar() {
  return (
    <div className='Navbar'>

      <div className='leftside'>
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSB1Dr9yCHdIhaJCbTDWEGxiwMovj0HgMxQ7A&s"
          alt="Logo"
          className="logo"
        />
      </div>

      <div className='rightside'>
        <h1>Julia's Book Haven</h1>

        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#">Books</a>
          <a href="#">Aesthetic</a>
        </div>
      </div>

    </div>
  );
}

export default Navbar;