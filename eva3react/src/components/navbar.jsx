function Navbar({ toggleDarkMode }) {

  return (

    <nav className="navbar navbar-expand-lg fixed-top">

      <div className="container">

        <a
          className="navbar-brand"
          href="#"
        >
          SERCOTEC
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menu"
        >

          <span className="navbar-toggler-icon"></span>

        </button>

        <div
          className="collapse navbar-collapse"
          id="menu"
        >

          <ul className="navbar-nav ms-auto align-items-lg-center">

            <li className="nav-item">

              <a
                className="nav-link"
                href="#nosotros"
              >
                Nosotros
              </a>

            </li>

            <li className="nav-item">

              <a
                className="nav-link"
                href="#servicios"
              >
                Servicios
              </a>

            </li>

            <li className="nav-item">

              <a
                className="nav-link"
                href="#faq"
              >
                FAQ
              </a>

            </li>

            <li className="nav-item">

              <a
                className="nav-link"
                href="#contacto"
              >
                Contacto
              </a>

            </li>

          </ul>

          <button
            className="btn dark-btn ms-lg-3 mt-3 mt-lg-0"
            onClick={toggleDarkMode}
          >
            🌙 Modo oscuro
          </button>

        </div>

      </div>

    </nav>

  )
}

export default Navbar