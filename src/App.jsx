import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import { AnimatePresence } from "framer-motion";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import ScrollToTop from "./components/ScrollToTop";



import Home from "./components/pages/Home/Home";
import About from "./components/pages/About/About";
import Products from "./components/pages/Products/Products";
import Services from "./components/pages/Services/Services";
import Contact from "./components/pages/Contact/Contact";


function AnimatedRoutes(){

  const location = useLocation();


  return(

    <AnimatePresence mode="wait">


      <Routes location={location} key={location.pathname}>


        <Route 
          path="/" 
          element={
            
              <Home />
           
          } 
        />


        <Route 
          path="/about" 
          element={

              <About />
           
          } 
        />


        <Route 
          path="/products" 
          element={
           
              <Products />
            
          } 
        />


        <Route 
          path="/services" 
          element={
            
              <Services />
            
          } 
        />


        <Route 
          path="/contact" 
          element={
          
              <Contact />
           
          } 
        />


      </Routes>


    </AnimatePresence>

  );

}





function App() {

  return (

    <BrowserRouter>

      <ScrollToTop />

      <Navbar />


      <AnimatedRoutes />


      <Footer />


    </BrowserRouter>

  );

}


export default App;