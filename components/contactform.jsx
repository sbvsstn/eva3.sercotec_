import { useState } from "react"

function ContactForm() {

  const [form, setForm] = useState({

    nombre: "",
    correo: "",
    mensaje: ""

  })

  const handleChange = (e) => {

    setForm({

      ...form,
      [e.target.name]: e.target.value

    })
  }

  const handleSubmit = (e) => {

    e.preventDefault()

   

    if (form.nombre.trim().length < 3) {

      alert("El nombre debe tener mínimo 3 caracteres")

      return
    }

    
    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailRegex.test(form.correo)) {

      alert("Correo inválido")

      return
    }

  

    if (form.mensaje.trim().length < 10) {

      alert("El mensaje es demasiado corto")

      return
    }

    alert("Formulario enviado correctamente")

    setForm({

      nombre: "",
      correo: "",
      mensaje: ""

    })
  }

  return (

    <section id="contacto" className="container py-5">

      <h2 className="text-center mb-5">

        Contacto

      </h2>

      <form onSubmit={handleSubmit}>

        <div className="mb-3">

          <label className="form-label">

            Nombre

          </label>

          <input
            type="text"
            name="nombre"
            className="form-control"
            value={form.nombre}
            onChange={handleChange}
          />

        </div>

        <div className="mb-3">

          <label className="form-label">

            Correo

          </label>

          <input
            type="email"
            name="correo"
            className="form-control"
            value={form.correo}
            onChange={handleChange}
          />

        </div>

        <div className="mb-3">

          <label className="form-label">

            Mensaje

          </label>

          <textarea
            name="mensaje"
            className="form-control"
            rows="5"
            value={form.mensaje}
            onChange={handleChange}
          ></textarea>

        </div>

        <button className="btn btn-primary">

          Enviar

        </button>

      </form>

    </section>
  )
}
<Footer />
export default ContactForm
