import "./About.css";
import { useNavigate } from "react-router-dom";
import aboutHero from "../../../assets/aboutHero.jpg";
import solarTeam from "../../../assets/solarTeam.jpg";

import {
  FaSun,
  FaBolt,
  FaBatteryFull,
  FaHome,
  FaLeaf,
  FaTools,
  FaSolarPanel
} from "react-icons/fa";



function About() {
  const navigate = useNavigate();

  return (

    <main className="about-page">



      {/* HERO */}

      <section className="about-hero">


        <img
          src={aboutHero}
          alt="Solar energy"
          className="about-hero-image"
        />


        <div className="about-hero-overlay"></div>



        <div className="about-hero-content">


          <span>
            ABOUT OUR COMPANY
          </span>



          <h1>
            Powering A Cleaner
            Energy Future
          </h1>



          <p>

            We design smart solar solutions
            that help homes and businesses
            achieve energy independence
            through clean renewable power.

          </p>


        </div>


      </section>







      {/* STORY */}


      <section className="about-story">


        <div className="about-story-image">


          <img
            src={aboutHero}
            alt="Solar panels"
          />


        </div>





        <div className="about-story-content">


          <span>
            WHO WE ARE
          </span>



          <h2>
            Creating Sustainable
            Energy Solutions
          </h2>



          <p>

            We are a renewable energy company
            dedicated to delivering reliable,
            affordable and efficient solar systems
            for residential and commercial clients.

          </p>



          <p>

            From consultation and design to
            installation and maintenance, we help
            customers transition into a cleaner
            energy future.

          </p>


        </div>


      </section>








      {/* HOW SOLAR WORKS */}


      <section className="solar-process">


        <div className="section-title">


          <span>
            HOW IT WORKS
          </span>


          <h2>
            Turning Sunlight Into Power
          </h2>


        </div>





        <div className="process-grid">



          <div className="process-card">


            <div className="process-icon">
              <FaSun />
            </div>


            <h3>
              Solar Capture
            </h3>


            <p>

              Solar panels capture energy
              from sunlight throughout the day.

            </p>


          </div>







          <div className="process-card">


            <div className="process-icon">
              <FaBolt />
            </div>


            <h3>
              Energy Conversion
            </h3>


            <p>

              Inverters convert solar energy
              into usable electricity.

            </p>


          </div>







          <div className="process-card">


            <div className="process-icon">
              <FaBatteryFull />
            </div>


            <h3>
              Power Storage
            </h3>


            <p>

              Battery systems store extra energy
              for later use.

            </p>


          </div>







          <div className="process-card">


            <div className="process-icon">
              <FaHome />
            </div>


            <h3>
              Smart Usage
            </h3>


            <p>

              Your home or business uses
              clean renewable power.

            </p>


          </div>


        </div>


      </section>









      {/* VALUES */}


      <section className="values-section">


        <div className="section-title">


          <span>
            WHY CHOOSE US
          </span>


          <h2>
            Built Around Trust
            And Innovation
          </h2>


        </div>





        <div className="values-grid">



          <div className="value-card">


            <div className="process-icon">
              <FaLeaf />
            </div>


            <h3>
              Clean Energy
            </h3>


            <p>

              Reduce dependence on traditional
              energy sources with renewable power.

            </p>


          </div>







          <div className="value-card">


            <div className="process-icon">
              <FaSolarPanel />
            </div>


            <h3>
              Expert Installation
            </h3>


            <p>

              Professional solar installation
              designed for maximum efficiency.

            </p>


          </div>







          <div className="value-card">


            <div className="process-icon">
              <FaTools />
            </div>


            <h3>
              Long Term Support
            </h3>


            <p>

              Continuous maintenance and support
              after installation.

            </p>


          </div>



        </div>


      </section>









      {/* STATS */}


      <section className="about-stats">


        <div>

          <h2>
            500+
          </h2>

          <p>
            Solar Systems Installed
          </p>

        </div>



        <div>

          <h2>
            10+
          </h2>

          <p>
            Years Experience
          </p>

        </div>




        <div>

          <h2>
            24/7
          </h2>

          <p>
            Customer Support
          </p>

        </div>


      </section>









      {/* TEAM IMAGE */}


      <section className="about-image-banner">


        <img
          src={solarTeam}
          alt="Solar team"
        />


      </section>









      {/* CTA */}


      <section className="about-cta">


        <h2>
          Ready To Switch
          To Solar Energy?
        </h2>



        <p>

          Start saving energy costs while
          building a cleaner future.

        </p>



        <button 
        onClick={() => navigate("/contact")}className="primary-btn">

          Contact Us

        </button>


      </section>



    </main>

  );

}


export default About;