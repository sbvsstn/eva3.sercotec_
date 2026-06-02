import { useEffect, useState } from "react";

function Testimonials() {

  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {

    fetch("http://localhost:3001/testimonials")

      .then((response) => response.json())

      .then((data) => {

        setTestimonials(data);

      });

  }, []);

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

            {
              testimonials.map((testimonial, index) => (

                <div
                  key={testimonial.id}
                  className={`carousel-item ${index === 0 ? "active" : ""}`}
                >

                  <div className="text-center">

                    <h4>
                      "{testimonial.text}"
                    </h4>

                    <p>
                      {testimonial.name}
                    </p>

                  </div>

                </div>

              ))
            }

          </div>

          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExample"
            data-bs-slide="prev"
          >

            <span className="carousel-control-prev-icon"></span>

          </button>

          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carouselExample"
            data-bs-slide="next"
          >

            <span className="carousel-control-next-icon"></span>

          </button>

        </div>

      </div>

    </section>
  )
}

export default Testimonials;