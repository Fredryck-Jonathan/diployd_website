import JonathanImg from "../../assets/jonathan-photo.png";

import ScrollArrow from "../../components/Arrow";


function About() {
    

    return (
        
        <section id="about-section" className="section white-bg" data-theme="dark">

            
            <div className="section__container">

                <h2 className="about__title">À propos de moi</h2>

                <div className="about__img-content">

                    <img src={JonathanImg} alt="" />

                </div>

                

                <div className="about__text-content">

                    <p className="about__intro">
                        "Je crée des sites web performants et sur mesure, adaptés à vos besoins.""
                    </p>

                    <div className="about__text-block">
                        <h3>Qui je suis</h3>
                        <p>Je suis <strong>Jonathan Fredryck</strong>, <strong>développeur web freelance</strong> basé à <strong>Dunkerque</strong>. Passionné par le web, je crée des sites et applications qui répondent aux besoins de mes clients et fonctionnent parfaitement sur tous les supports.
                        </p>
                    </div>

                    <div className="about__text-block">
                        <h3>Mon expertise</h3>
                        <p>Je maîtrise le <strong>front-end</strong> avec <strong>React.js</strong>, <strong>JavaScript</strong>, <strong>HTML</strong> et <strong>CSS</strong>, ainsi que le <strong>back-end</strong> avec <strong>Node.js</strong> et <strong>bases de données</strong>. Je suis capable de gérer l’ensemble d’un <strong>projet web</strong>, de la mise en place de l’architecture jusqu’au déploiement.</p>
                    </div>

                </div>


                <ScrollArrow link="#competences-section" text="Mes compétences technique" color="green"/>

            </div>
        </section>


    )


}

export default About