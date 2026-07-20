import "./Services.css";
import { useNavigate } from "react-router-dom";
import serviceHero from "../../../assets/serviceHero.jpg";
import installation from "../../../assets/installation.jpg";
import maintenance from "../../../assets/maintenance .jpg";
import consultation from "../../../assets/consultation.jpg";

import {
  FaSolarPanel,
  FaSun,
  FaBatteryFull,
  FaTools,
  FaBuilding,
  FaChartLine
} from "react-icons/fa";


function Services() {
  const navigate = useNavigate();

  return (

    <main className="services-page">



      {/* HERO */}


      <section className="services-hero">


        <img
          src={serviceHero}
          alt="Solar services"
          className="services-hero-image"
        />



        <div className="services-hero-overlay"></div>




        <div className="services-hero-content">


          <span>
            OUR SERVICES
          </span>



          <h1>
            Complete Solar
            Energy Solutions
          </h1>



          <p>

            From system design to installation
            and maintenance, we provide reliable
            solar solutions built for homes and
            businesses.

          </p>


        </div>


      </section>








      {/* INTRO */}



      <section className="services-intro">


        <div className="section-title">


          <span>
            WHAT WE DO
          </span>



          <h2>
            Helping You Switch
            To Clean Energy
          </h2>



          <p>

            Our team delivers professional solar
            services that improve energy
            efficiency, reduce costs and create
            long-term power independence.

          </p>


        </div>


      </section>








<section className="main-services">

  <div className="service-feature-card">

    <div className="service-feature-image">
      <img
        src={installation}
        alt="Solar installation"
      />
    </div>


    <div className="service-feature-content">

      <span>
        INSTALLATION
      </span>

      <h2>
        Professional Solar
        Installation
      </h2>

      <p>
        We install high-quality solar systems
        using modern equipment and expert
        techniques to ensure maximum
        performance and reliability.
      </p>

    </div>

  </div>

</section>
        
              {/* SERVICES GRID */}

      <section className="services-grid-section">


        <div className="section-title">

          <span>
            OUR SERVICES
          </span>

          <h2>
            Complete Solar Solutions
            For Every Need
          </h2>

          <p>
            From consultation to installation and maintenance,
            we provide reliable solar solutions designed for
            homes, businesses, and industries.
          </p>

        </div>





        <div className="services-grid">



          <div className="service-card">


            <div className="service-icon">

              <FaSolarPanel />

            </div>


            <h3>
              Solar Installation
            </h3>


            <p>

              Professional installation of high-quality
              solar systems designed for maximum
              efficiency and long-term performance.

            </p>


          </div>







          <div className="service-card">

  <img
    src={consultation}
    alt="Solar consultation"
    className="service-card-image"
  />

  <div className="service-icon">
    <FaSun />
  </div>

  <h3>
    Solar Consultation
  </h3>

  <p>
    We analyze your energy requirements
    and recommend the best solar solution
    for your property.
  </p>

</div>








          <div className="service-card">


            <div className="service-icon">

              <FaBatteryFull />

            </div>


            <h3>
              Battery Storage
            </h3>


            <p>

              Store excess solar energy and maintain
              reliable power availability even when
              sunlight is unavailable.

            </p>


          </div>








          <div className="service-card">

  <img
    src={maintenance}
    alt="Solar maintenance"
    className="service-card-image"
  />

  <div className="service-icon">
    <FaTools />
  </div>

  <h3>
    Maintenance
  </h3>

  <p>
    Keep your solar system performing at
    peak efficiency with regular inspection
    and professional maintenance.
  </p>

</div>





          <div className="service-card">


            <div className="service-icon">

              <FaBuilding />

            </div>


            <h3>
              Commercial Solar
            </h3>


            <p>

              Large-scale renewable energy systems
              built for offices, factories, and
              commercial buildings.

            </p>


          </div>








          <div className="service-card">


            <div className="service-icon">

              <FaChartLine />

            </div>


            <h3>
              Energy Optimization
            </h3>


            <p>

              Improve energy usage with smart
              monitoring systems and efficient
              solar management.

            </p>


          </div>



        </div>


      </section>






      {/* PROCESS SECTION */}


      <section className="service-process">



        <div className="section-title">


          <span>
            OUR PROCESS
          </span>


          <h2>
            Simple Steps To Solar Energy
          </h2>


        </div>





        <div className="process-grid">



          <div className="process-card">


            <span>
              01
            </span>


            <h3>
              Consultation
            </h3>


            <p>
              We understand your energy needs
              and inspect your property.
            </p>


          </div>






          <div className="process-card">


            <span>
              02
            </span>


            <h3>
              System Design
            </h3>


            <p>
              Our experts design a solar system
              optimized for your requirements.
            </p>


          </div>






          <div className="process-card">


            <span>
              03
            </span>


            <h3>
              Installation
            </h3>


            <p>
              Our team installs and configures
              your complete solar solution.
            </p>


          </div>






          <div className="process-card">


            <span>
              04
            </span>


            <h3>
              Support
            </h3>


            <p>
              We provide continuous monitoring
              and maintenance support.
            </p>


          </div>



        </div>


      </section>
            {/* WHY CHOOSE US */}


      <section className="services-stats">


        <div className="stats-card">


          <h2>
            500+
          </h2>


          <p>
            Solar Systems Installed
          </p>


        </div>





        <div className="stats-card">


          <h2>
            98%
          </h2>


          <p>
            Customer Satisfaction
          </p>


        </div>





        <div className="stats-card">


          <h2>
            10+
          </h2>


          <p>
            Years Of Experience
          </p>


        </div>





        <div className="stats-card">


          <h2>
            24/7
          </h2>


          <p>
            Technical Support
          </p>


        </div>


      </section>








      {/* TESTIMONIAL */}



      <section className="services-testimonial">



        <p>

          "The solar installation process was
          smooth, professional and helped us
          reduce our energy costs significantly."

        </p>



        <span>
          — Happy Solar Customer
        </span>



      </section>









      {/* CTA */}



      <section className="services-cta">



        <div className="cta-content">



          <h2>
            Ready To Power Your Future?
          </h2>



          <p>

            Get a reliable solar solution designed
            for your home or business.

          </p>




          <button
          onClick={() => navigate("/contact")}
           className="primary-btn">

            Get Free Consultation

          </button>



        </div>



      </section>



    </main>

  );

}


export default Services;