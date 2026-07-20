import "./Contact.css";

import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaSolarPanel,
  FaArrowRight
} from "react-icons/fa";

import contactHero from "../../../assets/contactHero.jpg";


function Contact(){


  return(

    <main className="contact-page">



      {/* HERO SECTION */}


      <section className="contact-hero">


        <img
          src={contactHero}
          alt="Solar contact"
          className="contact-hero-image"
        />



        <div className="contact-hero-overlay"></div>




        <div className="contact-hero-content">


          <span>
            CONTACT US
          </span>



          <h1>
            Let's Build Your
            Solar Future
          </h1>



          <p>

            Have questions about solar energy?
            Our team is ready to help you find
            the right solution for your home or
            business.

          </p>


        </div>


      </section>









      {/* CONTACT INFORMATION */}



      <section className="contact-info-section">


        <div className="section-title">


          <span>
            GET IN TOUCH
          </span>


          <h2>
            We Are Here To Help
          </h2>


          <p>

            Reach out to our solar specialists
            for consultation, installation and
            support.

          </p>


        </div>






        <div className="contact-cards">





          <div className="contact-card">


            <div className="contact-icon">

              <FaPhoneAlt />

            </div>



            <h3>
              Phone
            </h3>



            <p>
              +233 000 000 000
            </p>


          </div>







          <div className="contact-card">


            <div className="contact-icon">

              <FaEnvelope />

            </div>



            <h3>
              Email
            </h3>



            <p>
              info@solarcompany.com
            </p>


          </div>








          <div className="contact-card">


            <div className="contact-icon">

              <FaMapMarkerAlt />

            </div>



            <h3>
              Location
            </h3>



            <p>
              Accra, Ghana
            </p>


          </div>








          <div className="contact-card">


            <div className="contact-icon">

              <FaClock />

            </div>



            <h3>
              Working Hours
            </h3>



            <p>
              Mon - Sat | 8AM - 6PM
            </p>


          </div>





        </div>


      </section>
            {/* CONTACT FORM SECTION */}


      <section className="contact-form-section">



        <div className="contact-form-wrapper">



          <div className="contact-form-text">


            <span>
              SEND A MESSAGE
            </span>



            <h2>
              Request Your Solar Consultation
            </h2>



            <p>

              Tell us about your energy needs and
              our team will help design the right
              solar solution for you.

            </p>




            <div className="form-benefits">


              <div>

                <h3>
                  ✓ Free Consultation
                </h3>

                <p>
                  Get professional advice before
                  choosing your solar system.
                </p>

              </div>





              <div>

                <h3>
                  ✓ Custom Solutions
                </h3>

                <p>
                  Solar systems designed around
                  your property and energy usage.
                </p>

              </div>





              <div>

                <h3>
                  ✓ Expert Support
                </h3>

                <p>
                  Continuous assistance after
                  installation.
                </p>

              </div>


            </div>


          </div>








          <form className="contact-form">


            <input
              type="text"
              placeholder="Full Name"
            />



            <input
              type="email"
              placeholder="Email Address"
            />



            <input
              type="tel"
              placeholder="Phone Number"
            />



            <select>


              <option>
                Select Service
              </option>


              <option>
                Solar Installation
              </option>


              <option>
                Solar Maintenance
              </option>


              <option>
                Battery Storage
              </option>


              <option>
                Consultation
              </option>


            </select>





            <textarea

              placeholder="Tell us about your project"

              rows="5"

            />





            <button
              type="submit"
              className="primary-btn"
            >

              Send Request

            </button>



          </form>



        </div>


      </section>









      {/* LOCATION SECTION */}



      <section className="contact-location">



        <div className="location-box">



          <span>
            OUR LOCATION
          </span>



          <h2>
            Visit Our Solar Center
          </h2>



          <p>

            Come speak with our energy experts
            and explore the best solar options
            for your needs.

          </p>



          <div className="map-placeholder">

            Google Map

          </div>



        </div>



      </section>
            {/* CTA */}


      <section className="contact-cta">


        <div className="contact-cta-content">


          <FaSolarPanel className="cta-icon" />


          <h2>
            Ready To Switch
            To Solar Energy?
          </h2>



          <p>

            Get a professional solar assessment
            and start saving with clean renewable
            energy.

          </p>



          <button className="primary-btn">


            Request Consultation

            <FaArrowRight />


          </button>



        </div>


      </section>





    </main>

  );

}


export default Contact;