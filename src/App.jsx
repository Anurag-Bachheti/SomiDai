import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "../components/Navbar";
import Banner from "../components/Banner";

import Home from "../pages/Home";
import About from "../pages/About"
import Location from "../pages/Location";
import Menu from "../pages/Menu";


function App() {

  return (
    <>
      <Navbar />


      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>

      <About />
      <Menu />
      <Location />
    </>
  );
}

export default App;
