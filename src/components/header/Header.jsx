import {Link} from 'react-router-dom';

import "./Header.css"

const Header = () => {
    return (
        <header>
            <nav class="navbar__container">
                <p class="navbar__logo"> Sebastian Arias -EPN</p>
                <ul class="navbar__menu">
                    <li><a href = "#navbar">Hogar </a></li>
                    <li><a href="#about">Sobre mi</a></li>
                    <li><a href="#project">Proyectos</a></li>
                    <li><Link to = "/login">Iniciar sesion</Link></li>
                </ul>
                <a href="#contacto" className="btn btn_primary"></a>
            </nav>
        </header>
    )
}

export default Header

