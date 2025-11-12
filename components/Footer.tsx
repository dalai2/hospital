import Link from "next/link";
import Image from "next/image";
import { FaPhone, FaFacebookF, FaArrowRight } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer bg-gray-900 text-white">
      <div className="footer-primary py-12">
        <div className="container mx-auto px-4">
          <div className="row">
            {/* About */}
            <div className="col-sm-12 col-md-4 col-lg-3">
              <div className="footer-widget-about">
                <Image
                  src="/assets/images/logo/logo-light.png"
                  alt="SitoCSM Logo"
                  width={150}
                  height={50}
                  className="mb-8 w-auto h-auto"
                />
                <p className="mb-4">
                  Un equipo de profesionistas en Salud Mental, expertos en desarrollo, especializados en niños, adolescentes y adultos, capacitados para atender diversos trastornos mentales a lo largo de la vida.
                </p>
              </div>
            </div>

            {/* Empty column for spacing */}
            <div className="col-lg-3 hidden lg:block"></div>

            {/* Site Links */}
            <div className="col-sm-12 col-md-4 col-lg-3">
              <div className="footer-widget-nav">
                <h6 className="footer-widget__title text-lg font-semibold mb-4">Sitio</h6>
                <nav>
                  <ul className="list-none space-y-2">
                    <li>
                      <Link href="/" className="hover:text-primary transition-colors">
                        Inicio
                      </Link>
                    </li>
                    <li>
                      <Link href="/quienessomos" className="hover:text-primary transition-colors">
                        Quienes Somos
                      </Link>
                    </li>
                    <li>
                      <Link href="/servicios" className="hover:text-primary transition-colors">
                        Servicios
                      </Link>
                    </li>
                    <li>
                      <Link href="/contacto" className="hover:text-primary transition-colors">
                        Contáctanos
                      </Link>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>

            {/* Contact */}
            <div className="col-sm-12 col-md-4 col-lg-3">
              <div className="footer-widget-contact">
                <h6 className="footer-widget__title color-heading">Contáctanos</h6>
                <ul className="contact-list list-unstyled">
                  <li>Si usted tiene alguna pregunta en la que lo podamos ayudar, con gusto lo atenderemos</li>
                  <li>
                    <a href="tel:+524774497695" className="phone__number">
                      <FaPhone /> <span>(477) 4497 695</span>
                    </a>
                  </li>
                  <li className="color-body">Hidalgo 329,TP 23, Centro, C.P. 37000 León, Gto México</li>
                </ul>
                <div className="d-flex align-items-center">
                  <a
                    href="https://www.facebook.com/SitocSM-102991079099119"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn__primary btn__link mr-30"
                  >
                    <FaArrowRight /> <span>Síguenos en Redes</span>
                  </a>
                  <ul className="social-icons list-unstyled mb-0">
                    <li>
                      <a
                        href="https://www.facebook.com/SitocSM-102991079099119"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Facebook"
                      >
                        <FaFacebookF />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-secondary">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-sm text-gray-400">
              &copy; SitocSM 2022, All Rights Reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

