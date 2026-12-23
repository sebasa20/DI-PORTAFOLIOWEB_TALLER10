import "./Footer.css"

const Footer = () => {
  return (
    <footer className="container">
        <div className="footer">
            <h2 className="footer__title">
                Contactame
            </h2>
            <p className="footer__description">
                sebastian.arias01@epn.edu.ec
            </p>
            <a href="#portfolio" class="btn btn__light">Enviar mensaje</a>
        </div>
    </footer>
  )
}

export default Footer