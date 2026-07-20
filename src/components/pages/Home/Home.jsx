import "./Home.css";
import aboutImage from "../../../assets/aboutImage.jpg"
import panelImage from "../../../assets/panelImage.jpg"
import batteryImage from "../../../assets/batteryImage.jpg"
import inverterImage from "../../../assets/inverterImage.jpg"
import { useNavigate } from "react-router-dom";


function Home() {
  const navigate = useNavigate();

  return (

    <main className="home">


      {/* HERO SECTION */}

      <section className="hero">

        <div className="hero-overlay"></div>


        <div className="hero-content">


          <p className="hero-tag">
            NEXT GENERATION TECHNOLOGY
          </p>


          <h1>
            Innovation Built
            <br />
            For The Future
          </h1>


          <p className="hero-description">

            We create premium technology solutions
            designed to transform businesses and
            deliver exceptional digital experiences.

          </p>



          <div className="hero-buttons">

  <button
    className="primary-btn"
    onClick={() => navigate("/products")}
  >
    Explore Products
  </button>


  <button
    className="secondary-btn"
    onClick={() => navigate("/about")}
  >
    Learn More
  </button>

</div>


        </div>

      </section>




      {/* TRUSTED SECTION */}

      <section className="trusted">

        <p>
          TRUSTED BY HOMES & BUSINESSES POWERING A CLEANER FUTURE
        </p>

      </section>






      {/* ABOUT PREVIEW */}

      <section className="about-preview">


        <div className="about-image">

          <img
  src={aboutImage}
  alt="Solar installation"
/>

        </div>




        <div className="about-content">


          <span>
            ABOUT OUR ENERGY SOLUTIONS
          </span>



          <h2>
            Powering Tomorrow
            With Clean Solar Energy
          </h2>



          <p>

            We design and install reliable solar
            energy systems that help homes and
            businesses reduce energy costs while
            building a more sustainable future.

          </p>



<button
  className="primary-btn"
  onClick={() => navigate("/about")}
>
  Learn More
</button>


        </div>


      </section>      {/* PRODUCTS */}


      <section className="products-section">


        <div className="section-title">


          <span>
            OUR SOLAR PRODUCTS
          </span>



          <h2>
            Premium Energy Solutions
            Built For Every Need
          </h2>


        </div>





        <div className="product-grid">


          <div className="product-card">


            <div className="product-image">

  <img 
    src={panelImage}
    alt="Solar Panels"
  />

</div>


            <h3>
              Solar Panels
            </h3>


            <p>
              High-efficiency solar panels
              designed for maximum energy
              production.
            </p>


          </div>





          <div className="product-card">


            <div className="product-image">

  <img 
    src={batteryImage}
    alt="Battery Storage"
  />

</div>


            <h3>
              Battery Storage
            </h3>


            <p>
              Store excess solar power and
              enjoy reliable energy anytime.
            </p>


          </div>





          <div className="product-card">


            <div className="product-image">

  <img 
    src={inverterImage}
    alt="Solar Inverter"
  />

</div>


            <h3>
              Solar Inverters
            </h3>


            <p>
              Smart energy conversion systems
              built for efficiency.
            </p>


          </div>



        </div>


      </section>









      {/* SERVICES */}


      <section className="services-section">


        <div className="section-title">


          <span>
            OUR SERVICES
          </span>



          <h2>
            Complete Solar Energy Solutions
          </h2>


        </div>






        <div className="services-grid">



          <div className="service-card">

            <h3>
              Solar Installation
            </h3>

            <p>
              Professional installation for
              residential and commercial systems.
            </p>

          </div>





          <div className="service-card">

            <h3>
              Energy Consultation
            </h3>

            <p>
              We analyze your energy needs and
              recommend the best solar solution.
            </p>

          </div>





          <div className="service-card">

            <h3>
              Maintenance
            </h3>

            <p>
              Keep your solar system performing
              at its highest efficiency.
            </p>

          </div>





          <div className="service-card">

            <h3>
              Solar Upgrades
            </h3>

            <p>
              Improve existing systems with
              modern energy technology.
            </p>

          </div>


        </div>


      </section>
            {/* WHY US */}


      <section className="stats">


        <div>

          <h2>
            500+
          </h2>

          <p>
            Solar Installations
          </p>

        </div>





        <div>

          <h2>
            95%
          </h2>

          <p>
            Energy Efficiency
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


      </section>









      {/* TESTIMONIAL */}


      <section className="testimonial">


        <p>

          "Their solar solutions helped us
          reduce energy costs while creating
          a cleaner and more sustainable future."

        </p>



        <span>
          — Happy Customer
        </span>


      </section>









      {/* CTA */}


<section className="cta">

  <div className="cta-content">

    <span>
      GO SOLAR TODAY
    </span>


    <h2>
      Power Your Future
      With Clean Energy
    </h2>


    <p>
      Reduce energy costs and build a sustainable
      future with reliable solar solutions designed
      for your home or business.
    </p>


    <div className="cta-buttons">

      <button 
      onClick={() => navigate("/contact")}className="primary-btn">
        Get A Free Consultation
      </button>


      <button
      onClick={() => navigate("/services")} className="secondary-btn">
        View Our Solutions
      </button>

    </div>


  </div>



  <div className="cta-glow"></div>


</section>



    </main>

  );

}


export default Home;