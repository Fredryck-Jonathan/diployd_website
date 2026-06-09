function PortfolioCard(props) {
    
    const data = props.data;

    console.log(data)


    return (
        
        <div className="portfolio-card">

            <div className="portfolio-card__container">

                
                <div className="portfolio-card__img-content">

                    <img src={data.img} alt="" />

                </div>

                <div className="portfolio-card__text-content">

                    <h5>{data.title}</h5>


                    
                    <div className="portfolio-card__tag-content">

                        {data.tags.map((item, index) => (

                            <p key={index} className="portfolio-card__tag" style={{"--bg-color" : item.color, "--text-color": item.text_color}}>{item.name}</p>
                            
                        ))}

                    </div>


                    <div className="portfolio-card__line"></div>

                    
                    <p>{data.description}</p>

                    <a className="portfolio-card__link" href="#">En savoir plus sur le projet</a>
                
                </div>



            </div>

        </div>


    )


}

export default PortfolioCard