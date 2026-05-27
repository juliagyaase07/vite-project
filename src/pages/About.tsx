import React from 'react'
import Multiplepizzas from "../image.png";

function About() {
  return (
    <div className='about'>

        <div className='aboutTop'
         style={{backgroundImage: `url(${Multiplepizzas})`}}></div>
        <div className='aboutBottom'>
            <h1>ABOUT US</h1>
            <p>Welcome to Julia’s Book Haven—Where YA Literature Finds Its Voice.
               "I founded Julia’s Book Haven in 2026 when I was 18 years old, 
               right in the middle of navigating the transition from high school
                 to adulthood. During a time when life feels incredibly overwhelming,
                  books became my safe space, my inspiration, and my guide. But I
                   noticed a problem: mainstream algorithms often push the same few 
                   trending titles, missing the raw, diverse, and deeply impactful 
                   stories that youngadults actually need to read.Julia’s Book Haven
                    is an online sanctuary built by a Gen Z reader, strictly for young
                     adult readers. We skip the generic best-seller lists to hand-curate 
                     YA fiction, fantasy, and poetry that tackle real issues—identity, mental
                      health, resilience, and ambition.Our mission is simple: to empower young
                       people to own their narratives. Through our online platform, we don’t
                        just sell books; we host digital reading circles, amplify emerging young
                         authors, and build a global community where your voice is heard. You are
                          not just buying a book here—you are joining a movement of young readers 
                          changing the world, one page at a time."</p>
        </div>
      
    </div>
  )
}

export default About
