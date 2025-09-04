import React from "react";
import motion from "framer-motion";
import { Link } from "react-router-dom";
import Logo from "../Unknown-removebg-preview.png";
import '../index.css';
export default function Nav(){
    return(
        <nav className="flex fixed top-0 left-0 w-full items-center justify-center z-50"> 
        <div className=" items-center justify-between flex space-x-8 ml-4 text-xl font-medium text-gray-800">
              <Link to="/" >Acceuil</Link>
              <Link to="/offres">Offres</Link>
               <div className="flex items-center space-x-4 gap-2">
                  <img  src={Logo} alt="Logo" />
            
               </div>
              <Link to="/contact">Contact</Link>
              <Link to="/services">Services</Link>
            </div>
           

           

        </nav>
    )
}