function Testimonials() {

  return (

    <section className="bg-light py-5">

      <div className="container">

        <h2 className="text-center mb-5">
          Testimonios
        </h2>

        <div
          id="carouselExample"
          className="carousel slide"
          data-bs-ride="carousel"
        >

          <div className="carousel-inner">

            <div className="carousel-item active">

              <div className="text-center">

                <h4>"Excelente apoyo"</h4>

                <p>Cliente 1</p>

              </div>

            </div>

            <div className="carousel-item">

              <div className="text-center">

                <h4>"Muy recomendable"</h4>

                <p>Cliente 2</p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>

  )
}

export default Testimonials