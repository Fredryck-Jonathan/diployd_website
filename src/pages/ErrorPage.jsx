import { NavLink } from "react-router"




function ErrorPage() {
    

    return (
        
        <main className="error-page">
            <div className="error-page__container">

                <div className="error-page__text">

                    <h2>Erreur 404</h2>
                    <p>La page que vous cherchez n'existe pas !</p>

                </div>


                <NavLink to="/" className="error-page__link">Retournez à l'accueil</NavLink>


            </div>
        </main>


    )


}

export default ErrorPage