import { useEffect, useState } from "react";



function CompetenceCard(props) {

    const data = props.data;

    console.log(data)

    return (

        <div className="competence-card" style={{"--bg-color" : data.bgColor}}>


            <h3>{data.title}</h3>

            <p className="competence-card__description">{data.description}</p>

            <div className="competence-card__techno">

                <div className="competence-card__techno-title">
                    <p>Technologie</p>
                </div>

                
                <div className="competence-card__techno-gallery">

                    {

                        data.technologies.map((item, index) => 

                            <div key={index} style={{"--color-techno" : item.color, "--hover-color" : item.hoverColor}} className="competence-card__techno-content">

                                {

                                    item.icon && 

                                        <ion-icon name={item.icon}></ion-icon>

                                    
                                }


                                <p>{item.nom}</p>

                            </div>





                        )

                        
                    }

                </div>


            </div>


            <div className="competence-card__tools">

                <p className="competence-card__tools-title">Outils</p>
                
                <div className="competence-card__tools-gallery">

                    
                    {

                        data.tools.map((item, index) =>
                        
                            <p key={index} className="competence-card__tools-content">{item}</p>
                        
                        )

                        
                    }

                </div>



            </div>


        </div>

        
    )




}

export default CompetenceCard