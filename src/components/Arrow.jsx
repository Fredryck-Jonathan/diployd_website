function Arrow(props) {
    

    return (
        
        <div className={`arrow ${props.color === "green" ? "green" : "white"}`}>
            <a href={props.link} className="arrow__container">
                <p className="arrow__text">{props.text}</p>

                <div className="arrow__gallery" >
                    
                    <ion-icon name="chevron-down-outline"></ion-icon>
                
                </div>
            </a>
        </div>

    )
}

export default Arrow