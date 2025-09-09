import Nav from "./compo/nav";
import './App.css';
import React from 'react';
import Service from "./compo/service";
import './index.css';
import Offres from "./compo/offres";
import Acceuil from "./compo/acceuil";
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Contact from './compo/contact';

export default function App(){
  return(
    <Router>
      <Nav />
      <Routes>
        <Route path="/" element={<Acceuil />} />
        <Route path="/offres" element={<Offres />} />
  <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Service />} />

      </Routes>
    </Router>



  )

}