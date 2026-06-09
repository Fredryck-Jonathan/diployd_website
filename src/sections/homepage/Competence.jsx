import { useEffect, useState } from "react";
import ScrollArrow from "../../components/Arrow";

//import BentoCard from "../../components/BentoCard";

//Data
import dataCompetences from "../../data/competence";
import technoData from "../../data/techno";

//Components
import CompetenceCard from "../../components/CompetenceCard";


function Competences() {

    const [Data, setData] = useState(undefined)

    useEffect(() => {


        console.log(dataCompetences, technoData);

        const competenceWithTechno = dataCompetences.map((competence) => ({
            ...competence,
            technologies: competence.technologies.map(techId =>
                technoData.find(tech => tech.id === techId)
            )
        }));

        setData(competenceWithTechno);

    }, [])

    useEffect(() => {

        console.log(Data)

    }, [Data])



    return (
        
        <section id="competences-section" className="section green-bg" data-theme="light">
            <div className="section__container">

                <h2 className="competences__title">Mes compétences technique</h2>

                <div className="competences__gallery">

                    {
                        Data && Data.map((item, index) => (

                            item && <CompetenceCard key={index} data={item}></CompetenceCard>

                        ))
                    }

                </div>


                <ScrollArrow link="#services-section" text="Les Services" color="white"/>

            </div>
        </section>


    )


}

export default Competences