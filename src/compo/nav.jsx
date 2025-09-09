import React, { useState } from "react";
import motion from "framer-motion";
import { Link } from "react-router-dom";
import Logo from "../Unknown-removebg-preview.png";
import '../index.css';
export default function Nav(){
        const [open, setOpen] = useState(false);
        return (
            <nav className="flex fixed top-0 left-0 w-full items-center justify-center z-40">
                {/* Desktop navbar (inchangée) */}
                <div className="items-center justify-center flex space-x-4 ml-4 text-xl font-medium text-gray-800 md:flex hidden">
                    <Link to="/">Acceuil</Link>
                    <Link to="/offres">Offres</Link>
                    <div className="flex items-center space-x-4 gap-2">
                        <img src={Logo} alt="Logo" />
                    </div>
                    <Link to="/contact">Contact</Link>
                    <Link to="/services">Pourquoi Nous?</Link>
                </div>

                {/* Hamburger button visible sur mobile */}
                <button className="md:hidden absolute right-4 top-3 p-2" onClick={() => setOpen(!open)} aria-label="Menu">
                    <svg className="w-7 h-7 text-red-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>

                {/* Menu mobile */}
                {open && (
                    <div className="md:hidden fixed top-14 left-0 w-full backdrop-blur-md shadow-lg border-t font-3xl z-50">
                        <div className="flex flex-col items-center py-4 space-y-4 text-lg  font-3xl text-red-700">
                            <Link to="/" onClick={() => setOpen(false)}>Acceuil</Link>
                            <Link to="/offres" onClick={() => setOpen(false)}>Offres</Link>
                            <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
                            <Link to="/services" onClick={() => setOpen(false)}>Pourquoi Nous?</Link>
                        </div>
                    </div>
                )}
            </nav>
        );
    
}