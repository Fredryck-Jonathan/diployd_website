import logoDevWhite from "../../assets/logo-dev--white.png";
import { NavLink } from "react-router";


import ScrollArrow from "../../components/Arrow";

import BackgroundVideo from "../../assets/backgroundtest.mp4"

function Hero() {
    

    return (
        
        <section id="hero" className="section green-bg" data-theme="light">
            <div className="hero__container">

                
                <div className="hero__content">

                    <img className="hero__logo" src={logoDevWhite} alt="" />

                    <h2 className="hero__slogan">Le développement web pensé pour vos besoins</h2>

                    {/*<NavLink className="hero__cta" to="#">Services</NavLink>*/}


                </div>

                    <ScrollArrow link="#about-section" text="À propos de moi" color="white"/>

                <div className="hero__video-background">
                    <video autoPlay muted loop>
                        <source src={BackgroundVideo} type="video/mp4" />
                    </video>

                </div>

                <div className="hero__background-color"></div>
                

            </div>
        </section>


    )


}

export default Hero