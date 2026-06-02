function ServiceCard({ service }) {

  return (

    <div className="col-md-4 mb-4">

      <div className="card h-100 shadow">

        <img
          src={service.image}
          className="card-img-top"
          alt={service.title}
        />

        <div className="card-body d-flex flex-column">

          <h5>{service.title}</h5>

          <p>{service.description}</p>

          <a
            href="#contacto"
            className="btn btn-success mt-auto"
          >

            Contáctanos

          </a>

        </div>

      </div>

    </div>

  )
}

export default ServiceCard