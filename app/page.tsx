import Slider from "@/components/Slider";
import ContactInfo from "@/components/ContactInfo";
import { FaPhone, FaArrowRight } from "react-icons/fa";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      {/* Slider */}
      <Slider />

      {/* About Section */}
      <section className="about-layout2 pb-0 py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="row justify-center">
            <div className="col-sm-12 col-md-12 col-lg-10 col-xl-8">
              <div className="heading text-center mb-10">
                <div className="text-with-icon">
                  <div className="text__content">
                    <h3 className="heading__title text-3xl lg:text-4xl font-bold text-heading mb-6 font-primary">
                      ¿Cómo lo hacemos?
                    </h3>
                    <p className="heading__desc text-lg text-body mb-8 max-w-4xl mx-auto font-secondary">
                      Iniciando con una historia personal médico-psiquiátrica y un tratamiento personalizado, utilizando la orientación, tratamiento psicoterapéutico, psicofarmacológico y equipo de estimulación magnética transcraneal de última generación.
                    </p>
                    <Link
                      href="tel:+524774497695"
                      className="btn btn__secondary btn__rounded inline-flex items-center gap-2 px-8 py-4 mb-16"
                    >
                      <span>Llámanos</span>
                      <FaArrowRight />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <ContactInfo />
    </main>
  );
}

