import Link from "next/link";
import { FaPhone, FaFileMedical, FaHeart, FaArrowRight } from "react-icons/fa";

export default function ContactInfo() {
  return (
    <section className="contact-info py-0">
      <div className="container mx-auto px-4">
        <div className="row row-no-gutter">
          {/* Citas */}
          <div className="col-sm-12 col-md-4">
            <div className="contact-box flex flex-col md:flex-row items-start md:items-center">
              <div className="contact__icon mb-4 md:mb-0 md:mr-4 flex-shrink-0">
                <FaPhone />
              </div>
              <div className="contact__content flex-1">
                <h2 className="contact__title mb-2">
                  Citas
                </h2>
                <p className="contact__desc mb-4">
                  Para consultas o información, no dude en ponerse en contacto con nuestro personal, con gusto lo atenderemos.
                </p>
                <a
                  href="tel:+524774497695"
                  className="phone__number flex items-center gap-2"
                >
                  <FaPhone /> <span>(477) 4497 695</span>
                </a>
              </div>
            </div>
          </div>

          {/* Especialistas */}
          <div className="col-sm-12 col-md-4">
            <div className="contact-box flex flex-col md:flex-row items-start md:items-center">
              <div className="contact__icon mb-4 md:mb-0 md:mr-4 flex-shrink-0">
                <FaFileMedical />
              </div>
              <div className="contact__content flex-1">
                <h2 className="contact__title mb-2">
                  Especialistas
                </h2>
                <p className="contact__desc mb-4">
                  Somos especialistas calificados, para ver nuestras especialidades de click al botón.
                </p>
                <Link
                  href="/especialistas"
                  className="btn btn__white btn__outlined btn__rounded inline-flex items-center gap-2"
                >
                  <span>Especialistas</span>
                  <FaArrowRight />
                </Link>
              </div>
            </div>
          </div>

          {/* Horario */}
          <div className="col-sm-12 col-md-4">
            <div className="contact-box flex flex-col md:flex-row items-start md:items-center">
              <div className="contact__icon mb-4 md:mb-0 md:mr-4 flex-shrink-0">
                <FaHeart />
              </div>
              <div className="contact__content flex-1">
                <h2 className="contact__title mb-2">
                  Horario de Atención
                </h2>
                <ul className="time__list list-none space-y-2">
                  <li className="flex justify-between">
                    <span>Lun - Vier.</span>
                    <span className="font-semibold">9:00 am - 7:00 pm</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Sábado</span>
                    <span className="font-semibold">9:00 am - 7:00 pm</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Domingo</span>
                    <span className="font-semibold">Cerrado</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

