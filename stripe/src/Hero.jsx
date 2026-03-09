import React from 'react'
import phoneImg from './assets/phone.svg'
import hero from "./assets/hero.svg"

const Hero = () => {
  return(
   <div className="hero-set">
    <div className="hero-bg">
      <img src={hero} alt="phone" className="bg-img" />  
     </div>

     <div className="body-stripe">
      <div className="b1">
           <h1>Payments <br></br>infrastructure<br></br> for the internet</h1>
      <p>Millions of companies of all sizes—from startups to Fortune 500s—use,<br></br> Stripe’s software and APIs to accept payments, send payouts, and manage their <br></br>businesses online.</p>
      <button className="btn btn-primary">start now</button>  
      </div>
      <div className="b2">
      <img src={phoneImg} alt="phone" className="phone-img" />
      </div>
   
     </div>
   </div>
 
     
   
  )
}

export default Hero
