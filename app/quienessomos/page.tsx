import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaPhone, FaArrowRight, FaFacebookF } from "react-icons/fa";

export const metadata: Metadata = {
  title: "Quienes Somos - SitoCSM",
  description: "Conoce más sobre nuestro equipo de profesionales en salud mental",
};

const teamMembers = [
  {
    name: "Doctora Paulina Vázquez",
    job: "Médico Psiquiatra",
    description: "Psiquiatra de niños y adolescentes.\nFacilitadora del Círculo de seguridad para padres y maestros.\nCOS.",
    image: "/assets/images/team/1.jpg",
    facebook: "https://www.facebook.com/SitocSM-102991079099119",
  },
  {
    name: "Doctora Katia Valdivia De Nora",
    job: "Médico Cirujano",
    description: "Diplomado en Nutrición Pediátrica.\nServicio Social Profesional en el Centro de Atención Integral a los Servicios Esenciales de Salud de León Guanajuato.",
    image: "/assets/images/team/2.jpg",
    facebook: "https://www.facebook.com/SitocSM-102991079099119",
    phone: "+524774048493",
  },
  {
    name: "Doctor Juan Luis Vázquez",
    job: "Médico Psiquiatra",
    description: "Psiquiatra de niños y adolescentes.\nDiplomado en los servicios de atención Médica.",
    image: "/assets/images/team/3.jpg",
    facebook: "https://www.facebook.com/juanluis.vazquezhernandez.1",
    phone: "+524774497695",
  },
];

const values = [
  {
    number: "01",
    title: "Misión",
    description:
      "Nuestra misión es ofrecer una atención de calidad conforme a la normatividad nacional e internacional en Salud Mental. Generar investigación en la materia, capacitar y orientar a la población con respecto a estos temas.",
  },
  {
    number: "02",
    title: "Visión",
    description:
      "Nuestra visión es convertirnos en un sitio reconocido a nivel nacional e internacional para el tratamiento de trastornos mentales a lo largo de la vida, así como de orientación y prevención de los mismos trastornos.",
  },
  {
    number: "03",
    title: "VALORES",
    description:
      "Compromiso: Estamos comprometidos con nuestros pacientes para brindar atención de calidad y tratamientos apegados a la medicina basada en evidencia.\nIntegridad: Garantizar una atención responsable, humanista, congruente y ética frente a las necesidades de salud mental de nuestros pacientes.",
  },
  {
    number: "04",
    title: "VALORES",
    description:
      "Respeto: Reconocer la diversidad de los individuos, de sus derechos, libertades y cualidades, dando un trato digno, cordial y tolerante ante sus necesidades de salud mental, teniendo siempre presente su derecho a la información sobre su estado de salud.",
  },
];

export default function QuienesSomosPage() {
  return (
    <main>
      {/* Page Title */}
      <section className="page-title page-title-layout1 bg-overlay relative h-[400px] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/assets/images/page-titles/1.jpg"
            alt="SitoCSM"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/50 z-[1]"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="row">
            <div className="col-sm-12 col-md-12 col-lg-12 col-xl-5">
              <h1 className="pagetitle__heading text-4xl lg:text-5xl font-bold mb-4">
                SitocSM Somos expertos en Salud Mental
              </h1>
              <p className="pagetitle__desc text-xl mb-8">
                Hacemos investigación, damos capacitación y orientación en diversas áreas de la Salud
              </p>
              <div className="d-flex flex-wrap align-items-center gap-4">
                <Link
                  href="tel:+524774497695"
                  className="btn btn__primary btn__rounded bg-white text-primary px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors inline-flex items-center gap-2"
                >
                  <span>Llámanos</span>
                  <FaArrowRight />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-layout1 pb-0 py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="row">
            <div className="col-sm-12 col-md-12 col-lg-6">
              <div className="heading-layout2 mb-8">
                <h3 className="heading__title text-3xl font-bold text-gray-800 mb-8">
                  ¿Quiénes somos?
                </h3>
              </div>
              <div className="about__Text">
                <p className="mb-6 text-gray-700 text-lg">
                  Un equipo de profesionistas en Salud Mental, expertos en desarrollo, especializados en niños, adolescentes y adultos, capacitados para atender diversos trastornos mentales a lo largo de la vida.
                </p>
                <p className="mb-8 text-gray-700 text-lg">
                  Hacemos investigación, damos capacitación y orientación en diversas áreas de la Salud Mental, incorporamos farmacoterapia y tecnología de punta, como la estimulación magnética transcraneal.
                </p>
                <div className="d-flex align-items-center mb-8">
                  <Link
                    href="tel:+524774497695"
                    className="btn btn__primary btn__outlined btn__rounded inline-block border-2 border-primary text-primary px-6 py-3 rounded-full font-semibold hover:bg-primary hover:text-white transition-colors"
                  >
                    Llámanos
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-sm-12 col-md-12 col-lg-6">
              <div className="video-banner">
                <Image
                  src="/assets/images/about/1.jpg"
                  alt="SitoCSM"
                  width={600}
                  height={400}
                  className="rounded-lg w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="work-process work-process-carousel pt-16 pb-0">
        <div className="container mx-auto px-4">
          <div className="row">
            <div className="col-12">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
                {values.map((value, index) => (
                  <div key={index} className="process-item p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                    <span className="process__number text-3xl font-bold block mb-4">
                      {value.number}
                    </span>
                    <div className="process__icon mb-4">
                      <FaArrowRight className="text-2xl" />
                    </div>
                    <h4 className="process__title text-xl font-semibold mb-4">
                      {value.title}
                    </h4>
                    <p className="process__desc whitespace-pre-line">
                      {value.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="cta mt-16 py-12">
          <div className="container mx-auto px-4">
            <div className="row align-items-center">
              <div className="col-sm-12 col-md-7 col-lg-7">
                <h4 className="cta__title text-2xl font-bold mb-2">
                  En SitocSM estamos para ayudarte
                </h4>
                <p className="cta__desc">
                  Nos esforzamos en ofrecerte un servicio de calidad, personalizado y especializado con calidad humana.
                </p>
              </div>
              <div className="col-sm-12 col-md-3 col-lg-3 mt-4 md:mt-0">
                <Link
                  href="tel:+524774497695"
                  className="btn btn__secondary btn__rounded"
                >
                  <span>¡Llámanos Ya!</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-layout2 pb-16 lg:pb-20 pt-16">
        <div className="container mx-auto px-4">
          <div className="row">
            <div className="col-sm-12 col-md-12 col-lg-6 offset-lg-3">
              <div className="heading text-center mb-12">
                <h3 className="heading__title text-3xl font-bold text-gray-800 mb-4">
                  Conozca a nuestros médicos
                </h3>
                <p className="heading__desc text-gray-600 text-lg">
                  Nuestro equipo tiene habilidades excepcionales y está capacitado para ayudarlo con mucho gusto.
                </p>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-12">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {teamMembers.map((member, index) => (
                  <div key={index} className="member bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden">
                    <div className="member__img relative">
                      <Image
                        src={member.image}
                        alt={member.name}
                        width={370}
                        height={370}
                        className="object-cover w-full"
                      />
                    </div>
                    <div className="member__info p-6">
                      <h5 className="member__name text-xl font-semibold text-gray-800 mb-2">
                        {member.name}
                      </h5>
                      <p className="member__job text-primary font-semibold mb-3">{member.job}</p>
                      <p className="member__desc text-gray-600 mb-4 whitespace-pre-line">
                        {member.description}
                      </p>
                      <div className="mt-5 flex flex-wrap justify-between align-items-center">
                        <Link
                          href="/contacto"
                          className="text-primary hover:text-primary-dark font-semibold flex items-center gap-2"
                        >
                          <span>Contactar</span>
                          <FaArrowRight />
                        </Link>
                        <ul className="social-icons flex items-center gap-3 list-none">
                          <li>
                            <a
                              href={member.facebook}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-gray-600 hover:text-primary transition-colors"
                            >
                              <FaFacebookF />
                            </a>
                          </li>
                          {member.phone && (
                            <li>
                              <a
                                href={`tel:${member.phone}`}
                                className="text-gray-600 hover:text-primary transition-colors"
                              >
                                <FaPhone />
                              </a>
                            </li>
                          )}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
