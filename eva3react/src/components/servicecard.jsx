function ServiceCard({ service }) {

  return (

    <div className="card service-card h-100">

      <img
        src={service.image}
        className="card-img-top"
        alt={service.title}
      />

      <div className="card-body d-flex flex-column">

        <h5 className="fw-bold mb-3">

          {service.title}

        </h5>

        <p className="text-secondary">

          {service.description}

        </p>

        <a
          href="#contacto"
          className="btn hero-btn mt-auto"
        >

          Contáctanos

        </a>

      </div>

    </div>

  )
}

export default ServiceCard