import React from 'react'
import InstagramIcon from "@mui/icons-material/Instagram"
import FacebookIcon from "@mui/icons-material/Facebook"
import LinkedInIcon from "@mui/icons-material/LinkedIn"
import TwitterIcon from "@mui/icons-material/Twitter"
import "../styles/Footer.css" 

function Footer() {
  return (
    <div className='Footer'>
        <p>Made with love by Julia</p>
        <div className='socialMedia'> 
            <FacebookIcon/> <InstagramIcon/> <LinkedInIcon/> <TwitterIcon/>
        </div>

        <p> &copy; 2026 Julia'sHaven.com </p>
            
     </div>
  )
}

export default Footer;


