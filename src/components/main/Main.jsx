import "./Main.css"



const Main = () => {
    return (
        <main className="principal">
            <h1 className="principal__title">Hello I'm Sebastian Arias</h1>
            <main className="secondary">
                <p className= "principal__description">Soy estudiante de Desarrollo de Software en la EPN.
                Me gusta crear soluciones digitales, aprender nuevas tecnologías y desarrollar proyectos web.</p>
            </main>
            <main className="third">
                <p className="third__title">Repositorio GitHub</p>
                <a href="#ingresar" class="btn btn_light">Ingresar a mi GitHub</a>
            </main>
        </main>
)
}

export default Main