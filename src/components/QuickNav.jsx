import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router";

import Logo from "../assets/logo-dev--white.png"


function QuickNav() {
    
    const [isActiveQuickNav, setIsActiveQuickNav] = useState(false);

    const location = useLocation();

    return (
        
        <div id="home-quicknav" className={`quicknav`}>
            <div className="quicknav__container">

                <div className={`quicknav__inactive ${!isActiveQuickNav ? "active" : null}`}>

                    <button onClick={() => { setIsActiveQuickNav(true) }}>
                        <ion-icon name="menu-outline"></ion-icon>
                    </button>

                </div>


                

                <div className={`quicknav__active ${isActiveQuickNav ? "active" : null}`}>

                    <div className="quicknav__active-logo">

                        <img src={Logo} alt="Diployd Développeur Web" />

                    </div>
                    

                    
                    <div className="quicknav__active-nav">

                        <p className="quicknav__active-title">Naviguer sur le site</p>

                        <ul>

                            <li><NavLink to="/">Accueil</NavLink></li>
                            <li><NavLink to="/portfolio">Portfolio</NavLink></li>

                        </ul>

                    </div>


                    
                    {

                        location.pathname === "/" && (

                            <div className="quicknav__active-nav">
                                        
                                <p className="quicknav__active-title">Naviguer sur la page</p>

                                <ul>

                                    <li><a href="#hero">Accueil</a></li>
                                    <li><a href="/#about-section">À propos de moi</a></li>
                                    <li><a href="/#competences-section">Mes compétences Technique</a></li>
                                    <li><a href="/#services-section">Mes services</a></li>
                                    <li><a href="/#portfolio-preview-section">Mon portfolio</a></li>
                                    <li><a href="/#contact-section">Me contacter</a></li>

                                </ul>

                            </div>
                        )
                    }



                    <button onClick={() => { setIsActiveQuickNav(false) }}>
                        <ion-icon name="close-outline"></ion-icon>
                    </button>

                </div>

            </div>
        </div>


    )


}

export default QuickNav