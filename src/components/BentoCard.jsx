function BentoCard({ data }) {
    

    return (
        
        <div className={`bento-card ${data.size}`}>
            <div className="bento-card__container">

                <h4>{data.title}</h4>

                <div className="bento-card__text-content">

                    <div className="bento-card__technologies">
                        <p className="bento-card__technologies-title">Technologies</p>
                        {data.technologies.map((content) => {
                            return (
                                <p className="bento-card__technologie">{ content }</p>
                            )
                        })}
                    </div>

                        <div className="bento-card__tools">
                        <p className="bento-card__tools-title">Outils</p>
                        {data.tools.map((content) => {
                            return (
                                <p className="bento-card__technologie">{ content }</p>
                            )
                        })}
                    </div>

                </div>
                





            </div>
        </div>


    )


}

export default BentoCard