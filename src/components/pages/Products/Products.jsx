import "./Products.css";
import { useNavigate } from "react-router-dom";
import panelImage from "../../../assets/panelImage.jpg"
import batteryImage from "../../../assets/batteryImage.jpg"
import inverterImage from "../../../assets/inverterImage.jpg"


function Products() {

  const navigate = useNavigate();
  return (

    <main className="products-page">



      {/* HERO */}


      <section className="products-hero">


        <img
          src={panelImage}
          alt="Solar panels"
          className="products-hero-image"
        />


        <div className="products-hero-overlay"></div>



        <div className="products-hero-content">


          <span>
            OUR SOLAR PRODUCTS
          </span>



          <h1>
            Reliable Energy
            Solutions For Every Need
          </h1>



          <p>

            Discover premium solar technology
            designed to deliver clean,
            affordable and dependable power
            for homes and businesses.

          </p>



        </div>


      </section>







      {/* INTRODUCTION */}


      <section className="products-intro">


        <div className="section-title">


          <span>
            SMART ENERGY TECHNOLOGY
          </span>



          <h2>
            Built For Performance,
            Efficiency And Reliability
          </h2>


          <p>

            Our solar products combine advanced
            technology with durable engineering
            to provide long-term energy solutions
            you can depend on.

          </p>


        </div>


      </section>
            {/* PRODUCTS GRID */}


      <section className="products-grid-section">


        <div className="solar-products-grid">





          {/* SOLAR PANELS */}


          <div className="solar-product-card">


            <div className="product-image">


              <img
                src={panelImage}
                alt="Solar panels"
              />


            </div>



            <div className="product-content">


              <span>
                SOLAR PANELS
              </span>



              <h3>
                High Efficiency
                Solar Panels
              </h3>



              <p>

                Capture more sunlight and generate
                reliable electricity with advanced
                solar panel technology designed
                for residential and commercial use.

              </p>



              <button>
                Learn More
              </button>


            </div>


          </div>









          {/* BATTERY STORAGE */}


          <div className="solar-product-card">


            <div className="product-image">


              <img
                src={batteryImage}
                alt="Solar battery storage"
              />


            </div>



            <div className="product-content">


              <span>
                ENERGY STORAGE
              </span>



              <h3>
                Smart Battery
                Storage Systems
              </h3>



              <p>

                Store excess solar energy and
                maintain reliable power even when
                sunlight is unavailable.

              </p>



              <button>
                Learn More
              </button>


            </div>


          </div>









          {/* INVERTERS */}


          <div className="solar-product-card">


            <div className="product-image">


              <img
                src={inverterImage }
                alt="Solar inverter"
              />


            </div>



            <div className="product-content">


              <span>
                POWER MANAGEMENT
              </span>



              <h3>
                Intelligent Solar
                Inverters
              </h3>



              <p>

                Convert solar energy efficiently
                while monitoring and optimizing
                your power usage.

              </p>



              <button>
                Learn More
              </button>


            </div>


          </div>





        </div>


      </section>









      {/* SOLAR PACKAGES */}


      <section className="packages-section">


        <div className="section-title">


          <span>
            SOLAR PACKAGES
          </span>



          <h2>
            Solutions Designed
            Around Your Energy Needs
          </h2>


        </div>





        <div className="package-grid">



          <div className="package-card">


            <h3>
              Home Solar
            </h3>



            <p>

              Perfect for homes looking to
              reduce electricity bills and gain
              energy independence.

            </p>



            <ul>

              <li>
                Solar Panels
              </li>


              <li>
                Smart Inverter
              </li>


              <li>
                Optional Battery Storage
              </li>


            </ul>


          </div>






          <div className="package-card">


            <h3>
              Business Solar
            </h3>



            <p>

              Powerful commercial systems
              built to support growing
              businesses.

            </p>



            <ul>

              <li>
                High Capacity Panels
              </li>


              <li>
                Energy Monitoring
              </li>


              <li>
                Maintenance Support
              </li>


            </ul>


          </div>






          <div className="package-card">


            <h3>
              Industrial Solar
            </h3>



            <p>

              Large scale energy systems
              designed for maximum output.

            </p>



            <ul>

              <li>
                Custom Design
              </li>


              <li>
                Advanced Storage
              </li>


              <li>
                Long Term Support
              </li>


            </ul>


          </div>


        </div>


      </section>
            {/* WHY OUR PRODUCTS */}


      <section className="product-benefits">


        <div className="section-title">


          <span>
            WHY CHOOSE OUR PRODUCTS
          </span>



          <h2>
            Designed For A Smarter
            Energy Future
          </h2>


        </div>





        <div className="benefits-grid">



          <div className="benefit-card">


            <h3>
              Long Lasting Performance
            </h3>


            <p>

              Built with reliable materials
              and advanced technology for
              years of dependable operation.

            </p>


          </div>






          <div className="benefit-card">


            <h3>
              Energy Savings
            </h3>


            <p>

              Reduce electricity costs by
              generating and managing your
              own clean energy.

            </p>


          </div>






          <div className="benefit-card">


            <h3>
              Professional Support
            </h3>


            <p>

              From product selection to
              installation, our team supports
              your complete solar journey.

            </p>


          </div>



        </div>


      </section>









      {/* PRODUCT STATS */}


      <section className="product-stats">


        <div>


          <h2>
            25+
          </h2>


          <p>
            Years Product Lifespan
          </p>


        </div>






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
            24/7
          </h2>


          <p>
            Energy Support
          </p>


        </div>


      </section>









      {/* CTA */}


      <section className="products-cta">


        <h2>
          Ready To Build Your
          Solar Energy System?
        </h2>



        <p>

          Talk with our experts and discover
          the right solar solution for your
          home or business.

        </p>



        <button
        onClick={() => navigate("/contact")}
         className="primary-btn">

          Request Consultation

        </button>


      </section>





    </main>

  );

}


export default Products;