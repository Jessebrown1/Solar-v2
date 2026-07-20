import "./Footer.css";
import { NavLink } from "react-router-dom";

function Footer() {

  return (

    <footer className="footer">


      <div className="footer-container">



        {/* Brand */}

        <div className="footer-brand">


          <NavLink to="/" className="footer-logo">
            SOLARIX
          </NavLink>



          <p>

            Delivering clean solar energy
            solutions for homes and businesses
            through reliable renewable technology.

          </p>


        </div>







        {/* Navigation */}

        <div className="footer-column">


          <h3>
            Company
          </h3>


          <NavLink to="/">
            Home
          </NavLink>


          <NavLink to="/about">
            About
          </NavLink>


          <NavLink to="/products">
            Products
          </NavLink>


          <NavLink to="/services">
            Services
          </NavLink>


          <NavLink to="/contact">
            Contact
          </NavLink>


        </div>








        {/* Services */}

        <div className="footer-column">


          <h3>
            Solutions
          </h3>


          <a>
            Solar Installation
          </a>


          <a>
            Battery Storage
          </a>


          <a>
            Energy Consultation
          </a>


          <a>
            Maintenance
          </a>


        </div>








        {/* Contact */}

        <div className="footer-column">


          <h3>
            Contact
          </h3>


          <p>
            Accra, Ghana
          </p>


          <p>
            +233 000 000 000
          </p>


          <p>
            info@solarix.com
          </p>


        </div>



      </div>








      {/* Bottom */}

      <div className="footer-bottom">


        <p>
          © 2026 Solarix. All rights reserved.
        </p>


        <p>
          Clean Energy • Sustainable Future
        </p>


      </div>



    </footer>

  );

}


export default Footer;