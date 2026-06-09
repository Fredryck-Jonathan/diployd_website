import HeroSection from "../sections/homepage/Hero";
import ServicesSection from "../sections/homepage/Services";
import AboutSection from "../sections/homepage/About";
import PortfolioPreviewSection from "../sections/homepage/PortfolioPreview";
import ContactSection from "../sections/homepage/Contact";
import CompetencesSection from "../sections/homepage/Competence";

import QuickNav from "../components/QuickNav";

function HomePage() {
    
    return (
        
        <main className="home-page">

            <div className="home-page__container">

                <HeroSection />
                <AboutSection />
                <CompetencesSection/>
                <ServicesSection />
                <PortfolioPreviewSection />
                <ContactSection/>

                


            </div>

        </main>

    )

}

export default HomePage