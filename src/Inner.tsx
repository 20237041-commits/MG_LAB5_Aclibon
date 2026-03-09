
import './App.css'
import EventHandling from './EventHandling';
import CarouselFadeExample from './CarouselFadeExample';
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navigate from "./Navigate";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";


function Inner() {

  return (
    <>
    <div className='Container'>
    <BrowserRouter>
    <Navigate />

      <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/about" element={<About />} />

      <Route path="/contact" element={<Contact />} />

      

      </Routes>
      <div className='container'>
        <Home/>
        <CarouselFadeExample/>

        <br />
        <br />
        <h1 style={{textAlign:'center'}}>Join Us to A Seccessful Future</h1>

      <EventHandling/>

      </div>
      

    </BrowserRouter>


    </div>

    </>
  );
}

export default Inner;