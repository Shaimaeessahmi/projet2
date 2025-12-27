import React from 'react'
import "./Footer.css"

function Footer() {
  return (
    <div>
       <footer className='footer'>

      <div className="container">
        <div className="row">
          <div className="footer-col">
            <h4>company</h4>
            <ul>
              <li><a href="#">Home</a></li>
              <li><a href="/femme">Femme</a></li>
              <li><a href="/homme">Homme</a></li>
              <li><a href="/accessoire">Accessoire</a></li>
 <li><a href="/contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><a href="#">Adresse:Rue Al Araar, Hassan Rabat </a></li>
              <li><a href="#">Tele:0695432155</a></li>
              <li><a href="#">Email: chamalux@gmail.com</a></li>
              <li><a href="#">Fax:0500743744</a></li>
              
            </ul>
          </div>
          <div className="footer-col">
            <h4>online shop</h4>
            <ul>
              <li><a href="#">Tishert</a></li>
              <li><a href="#">Jeans</a></li>
              <li><a href="#">Bague</a></li>
              <li><a href="#">montre</a></li>
             
            </ul>
          </div>
          <div className="footer-col">
            <h4>follow us</h4>
            <div className="social-links">
             <a href="#" class="fab fa-facebook-f"></a>
        <a href="#" class="fab fa-twitter"></a>
        <a href="#" class="fab fa-instagram"></a>
       
        <a href="#" class="fab fa-pinterest"></a>
            </div>
          </div>
        </div>
      </div>
    </footer>
 
    </div>
  )
}

export default Footer
