function Navbar({ toggleDarkMode }) {

  return (

    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">

      <div className="container">

        <a className="navbar-brand" href="#">
          SERCOTEC
        </a>

        <button
          className="navbar-toggler"
          data-bs-toggle="collapse"
          data-bs-target="#menu"
        >

          <span className="navbar-toggler-icon"></span>

        </button>

        <div className="collapse navbar-collapse" id="menu">

          <ul className="navbar-nav ms-auto">

            <li className="nav-item">

              <a className="nav-link" href="#nosotros">
                Nosotros
              </a>

            </li>

            <li className="nav-item">

              <a className="nav-link" href="#servicios">
                Servicios
              </a>

            </li>

            <li className="nav-item">

              <a className="nav-link" href="#contacto">
                Contacto
              </a>

            </li>

          </ul>

          <button
            className="btn btn-outline-light ms-3"
            onClick={toggleDarkMode}
          >

            

          </button>

        </div>

      </div>

    </nav>
  )
}


export default Navbar