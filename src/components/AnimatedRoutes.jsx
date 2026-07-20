import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";


import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Products from "./pages/Products/Products";
import Services from "./pages/Services/Services";

import PageTransition from "./PageTransition";


function AnimatedRoutes(){

    const location = useLocation();


    return (

        <AnimatePresence mode="wait">


            <Routes 
                location={location} 
                key={location.pathname}
            >


                <Route
                    path="/"
                    element={
                        <PageTransition>
                            <Home/>
                        </PageTransition>
                    }
                />


                <Route
                    path="/about"
                    element={
                        <PageTransition>
                            <About/>
                        </PageTransition>
                    }
                />


                <Route
                    path="/products"
                    element={
                        <PageTransition>
                            <Products/>
                        </PageTransition>
                    }
                />


                <Route
                    path="/services"
                    element={
                        <PageTransition>
                            <Services/>
                        </PageTransition>
                    }
                />


            </Routes>


        </AnimatePresence>

    );

}


export default AnimatedRoutes;