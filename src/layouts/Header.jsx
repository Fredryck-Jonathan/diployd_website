import { NavLink } from "react-router";
import logoDevWhite from "../assets/logo-dev--white.png";

import QuickNav from "../components/QuickNav";



function Header() {
    

    return (
        
        <main className="header">
            <div className="header__container">

                {/*<NavLink className="header__container-img-link" to="/">

                    <img src={logoDevWhite} alt="Diployd Développeur web" />

                </NavLink>
                    
                
                <ul className="header__container-link-nav">

                    <li>
                        <NavLink to="/portfolio">Portfolio</NavLink>
                    </li>

                </ul>*/}


                <QuickNav></QuickNav>


            </div>
        </main>


    )


}

export default Header