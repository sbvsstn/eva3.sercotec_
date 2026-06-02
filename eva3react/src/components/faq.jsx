import { useEffect, useState } from "react";

function FAQ() {

  const [faqs, setFaqs] = useState([]);

  useEffect(() => {

    fetch("http://localhost:3001/faq")

      .then((response) => response.json())

      .then((data) => {

        setFaqs(data);

      });

  }, []);

  return (

    <section className="container py-5">

      <h2 className="text-center mb-5">
        Preguntas Frecuentes
      </h2>

      <div className="accordion" id="faqAccordion">

        {
          faqs.map((faq, index) => (

            <div
              className="accordion-item"
              key={faq.id}
            >

              <h2 className="accordion-header">

                <button
                  className={`accordion-button ${index !== 0 ? "collapsed" : ""}`}
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target={`#collapse${faq.id}`}
                >

                  {faq.question}

                </button>

              </h2>

              <div
                id={`collapse${faq.id}`}
                className={`accordion-collapse collapse ${index === 0 ? "show" : ""}`}
                data-bs-parent="#faqAccordion"
              >

                <div className="accordion-body">

                  {faq.answer}

                </div>

              </div>

            </div>

          ))
        }

      </div>

    </section>
  )
}

export default FAQ;