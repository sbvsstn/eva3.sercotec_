import { useEffect, useState } from "react";

function About() {

  const [about, setAbout] = useState([]);

  useEffect(() => {

    fetch("http://localhost:3001/about")

      .then(response => response.json())

      .then(data => {

        setAbout(data);

      })

      .catch(error => {

        console.error("Error al cargar información:", error);

      });

  }, []);

  return (

    <section id="nosotros" className="container py-5">

      <h2 className="text-center mb-4">
        Nosotros
      </h2>

      {
        about.map(item => (

          <div
            key={item.id}
            className="card shadow-sm border-0 p-4"
          >

            <h3>
              {item.title}
            </h3>

            <p>
              {item.text}
            </p>

          </div>

        ))
      }

    </section>

  );
}

export default About;