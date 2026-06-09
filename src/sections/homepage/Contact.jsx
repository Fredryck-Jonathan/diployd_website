import FormContact from "../../components/FormContact";

function Contact() {
    

    return (
        
        <section id="contact-section" className="section white-bg" data-theme="dark">
            <div className="section__container">

                
                <h2 className="contact-section__title">Me contacter</h2>

                <div className="contact-section__gallery">

                    
                    <div className="contact-section__mes-contact">

                        <h3>Mes contacts</h3>

                        <ul className="contact-section__all-contacts">

                            <li><p>Mail: diployd.web@gmail.com</p></li>

                        </ul>

                    </div>

                    <div className="contact-section__form">
                    
                        <FormContact></FormContact>

                    </div>

                </div>

            </div>
        </section>


    )


}

export default Contact