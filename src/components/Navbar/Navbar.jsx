import "./Navbar.css";
import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {


  const [menuOpen, setMenuOpen] = useState(false);

  const [scrolled, setScrolled] = useState(false);



  useEffect(() => {


    const handleScroll = () => {


      if (window.scrollY > 80) {

        setScrolled(true);

      } else {

        setScrolled(false);

      }


    };



    window.addEventListener(
      "scroll",
      handleScroll
    );



    return () => {

      window.removeEventListener(
        "scroll",
        handleScroll
      );

    };


  }, []);





  return (


    <header
      className={`navbar ${scrolled ? "scrolled" : ""}`}
    >



      <div className="navbar-container">



        <NavLink
          to="/"
          className="logo"
        >

          SOLARIX

        </NavLink>






        <nav
          className={`nav-links ${menuOpen ? "open" : ""}`}
        >


          <NavLink
            to="/"
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </NavLink>



          <NavLink
            to="/about"
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            About
          </NavLink>



          <NavLink
            to="/products"
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            Products
          </NavLink>



          <NavLink
            to="/services"
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            Services
          </NavLink>



          <NavLink
            to="/contact"
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </NavLink>



        </nav>








        <a
          href="#contact"
          className="contact-btn"
        >

          Get Started

        </a>







        <button

          className={`hamburger ${menuOpen ? "active" : ""}`}

          onClick={() => setMenuOpen(!menuOpen)}

        >


          <span></span>

          <span></span>

          <span></span>


        </button>





      </div>



    </header>


  );

}


export default Navbar;