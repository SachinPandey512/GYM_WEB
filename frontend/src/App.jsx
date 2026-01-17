import React from 'react'
import { ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import { BrowserRouter  as Router} from 'react-router-dom';
import "./App.css";
import Navbar from './Components/Navbar';
import Hero from './Components/Hero';
import WorkoutSession from './Components/WorkoutSession';
import Gallery from './Components/Gallery';
import Pricing from './Components/Pricing';
import BMICalculator from './Components/BMICalculator';
import Footer from './Components/Footer';
import Contact from './Components/Contact';

const App = () => {
  return (
    <Router>
     
    <Navbar/>
    <Hero/>
    <WorkoutSession/>
    <Gallery/>
    <Pricing/>
    <BMICalculator/>
    <Contact/>
    <Footer/>
    <ToastContainer theme="dark" position="top-center"/>
    </Router>
  )
}

export default App;