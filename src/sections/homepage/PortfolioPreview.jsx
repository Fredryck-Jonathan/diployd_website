import { NavLink } from "react-router";
import ScrollArrow from "../../components/Arrow";

import PortfolioCard from "../../components/PortfolioCard";

import portfolioDataTest from "../../data/portfoliotestdata";


function PortfolioPreview() {
    

    return (
        
        <section id="portfolio-preview-section" className="section green-bg" data-theme="light">
            
            <div className="section__container">

                <h2 className="portfolio-preview__title">Portfolio</h2>

                <div className="portfolio-preview__gallery">

                    {portfolioDataTest.map((item, index) => (

                        <PortfolioCard key={index} data={item}></PortfolioCard>

                        
                    ))}


                </div>

                <NavLink className="portfolio-preview__link-all-portfolio" to="/portfolio">Voir tout mes projets</NavLink>




                <ScrollArrow link="#contact-section" text="Me contacter" color="white"/>



            </div>
        </section>


    )


}

export default PortfolioPreview