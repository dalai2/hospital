import type { Metadata } from "next";
import Image from "next/image";
import { FaBrain, FaCheckCircle, FaHeart, FaUserMd, FaAmbulance, FaPills } from "react-icons/fa";

export const metadata: Metadata = {
  title: "Estimulación Magnética Transcraneal - SitoCSM",
  description: "Tratamiento con estimulación magnética transcraneal de última generación",
};

export default function EstimulacionMagneticaPage() {
  return (
    <main>
      {/* Page Title */}
      <section className="page-title page-title-layout2 text-center pb-0 relative h-[400px] flex items-center">
        <Image
          src="/assets/images/page-titles/3.jpg"
          alt="Estimulación Magnética Background"
          fill
          priority
        />
        <div className="absolute inset-0 from-primary/80 to-primary-dark/80"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="row">
            <div className="col-sm-12 col-md-12 col-lg-12 col-xl-8 offset-xl-2">
              <div className="pagetitle__icon text-white text-6xl mb-4 flex justify-center items-center">
                <FaBrain />
              </div>
              <h1 className="pagetitle__heading text-4xl lg:text-5xl font-bold text-white mb-4">
                La Estimulación Magnética
              </h1>
              <p className="pagetitle__desc text-white mb-8">
                Transcraneal y la Depresión
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section id="content" className="py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="row">
            <div className="col-sm-12 col-md-12 col-lg-8">
              <div className="text-block mb-12">
                <p className="heading__desc font-bold text-primary text-xl mb-8">
                  Terapia con Estimulación Magnética Transcraneal
                </p>
              </div>

              <div className="text-center mb-8">
                <Image
                  src="/assets/images/about/2.jpg"
                  alt="Estimulación Magnética"
                  width={800}
                  height={400}
                  className="rounded-lg mx-auto"
                />
              </div>

              <div className="prose prose-lg max-w-none mb-8">
                <p className="mb-6">
                  <strong>¿Qué es la estimulación magnética transcraneal?</strong>
                </p>
                <p className="mb-6 text-gray-700">
                  La estimulación magnética es una técnica no invasiva e indolora para excitar y despolarizar las neuronas del cerebro y el sistema nervioso periférico. Usando la inducción electromagnética. La excitación se consigue mediante corrientes eléctricas inducidas en el tejido usando campos magnéticos.
                </p>
                <p className="mb-6 text-gray-700">
                  Cuando se emplea la estimulación magnética transcraneal en forma repetitiva (EMTr), puede producir efectos de larga duración, tales como la mejora del estado de ánimo en las depresiones y otros trastornos mentales.
                </p>

                <p className="mb-4 font-semibold text-lg">Como funciona:</p>
                <ul className="list-disc list-inside space-y-2 mb-6 text-gray-700">
                  <li>Las células del cerebro se comunican unas con otras al liberar neurotransmisores que crean un impulso eléctrico.</li>
                  <li>Este procedimiento utiliza una bobina especial para crear un campo magnético en el área del cerebro que se quiere estimular.</li>
                  <li>Las células nerviosas son estimuladas incrementando la actividad cerebral a niveles normales.</li>
                </ul>

                <p className="mb-6 text-gray-700">
                  La depresión es un trastorno emocional que causa un sentimiento de tristeza constante y una pérdida de interés en realizar diferentes actividades. Afecta los sentimientos, los pensamientos y el comportamiento de una persona, y puede causar una variedad de problemas físicos y emocionales. Es posible que tenga dificultades para realizar las actividades cotidianas y que, a veces, se piensa y sienta que no vale la pena vivir.
                </p>

                <div className="text-center mb-8">
                  <Image
                    src="/assets/images/banners/7b.jpg"
                    alt="Depresión"
                    width={800}
                    height={400}
                    className="rounded-lg mx-auto"
                  />
                </div>

                <p className="mb-6 text-gray-700">
                  Más que solo una tristeza pasajera, la depresión no es una debilidad y uno no puede recuperarse de la noche a la mañana de manera sencilla. La depresión puede requerir tratamiento a largo plazo. La mayoría de las personas con depresión se sienten mejor con medicamentos, con psicoterapia o con ambos. Afecta en todas las edades de la vida, condiciones sociales y en todo el mundo. También provoca efectos nefastos en las relaciones familiares, amigos, en el trabajo y actividades recreativas.
                </p>

                <p className="mb-6 text-gray-700">
                  El tratamiento con Estimulación Magnética Transcraneal repetitiva (EMTr), es el más estudiado, coadyuvando en la mejoría en la depresión en todos sus grados, en pacientes con depresión resistente la mejoría es de 40 a 70%. En pacientes con pobre respuesta a tratamiento psicofarmacológico (a dosis terapéuticas y psicoterapia), los resultados hasta ahora obtenidos son del 50%.
                </p>

                <p className="mb-6 text-gray-700">
                  Este nuevo tratamiento, con estimulación magnética transcraneal (EMT), consiste en producir pulsos magnéticos, dirigidos a regiones precisas de la cabeza para provocar cambios eléctricos y químicos en el cerebro y así recuperar la salud mental.
                </p>

                <div className="text-center mb-8">
                  <Image
                    src="/assets/images/banners/7.jpg"
                    alt="Tratamiento TMS"
                    width={800}
                    height={400}
                    className="rounded-lg mx-auto"
                  />
                </div>

                <p className="mb-6 text-gray-700">
                  En la depresión se apaga la corteza prefrontal dorsolateral izquierda; con esta herramienta terapéutica, se puede estimular esa zona. En la ansiedad ocurre lo contrario: la zona prefrontal está hiperexcitada, la EMT la inhibe, para obtener la mejoría.
                </p>

                <p className="mb-6 text-gray-700">
                  La Estimulación Magnética Transcraneal, se ha aplicado, con buenos resultados en los trastornos obsesivo-compulsivos, trastornos de ansiedad, adicciones, entre otros.
                </p>

                <p className="mb-6 text-gray-700">
                  El uso de la EMT requiere de un protocolo para cada trastorno. Se requiere de una historia clínica completa, descartando a pacientes que no se beneficiarán con el tratamiento. Una vez que se tiene el Dx preciso y se corrobora que puede ser beneficiado. Se definen el número de sesiones a realizar. La zona que debe recibir la estimulación, el número de pulsos magnéticos y la profundidad de la región a estimular.
                </p>

                <p className="mb-6 text-gray-700">
                  El tratamiento estándar suele durar 30 sesiones, con una duración promedio de 30 minutos, por sesión. Existen protocolos autorizados por la FDA y la Agencia Europea, para los trastornos que han sido estudiados. Los eventos adversos más frecuentes, son cefalea leve.
                </p>

                <p className="mb-6 text-gray-700">
                  La EMT es una técnica de neuromodulación, focal (concentra los estímulos en una parte concreta del cerebro). es inocua, (el paciente se va a su casa al terminar la sesión).
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section className="features-layout2 pt-20 pb-20 relative" style={{ backgroundColor: 'rgba(33, 205, 192, 0.85)' }}>
        <div className="container mx-auto px-4 relative z-10">
          <div className="row mb-12">
            <div className="col-sm-12 col-md-6 col-lg-6">
              {/* Empty container on the left */}
            </div>
            <div className="col-sm-12 col-md-6 col-lg-6">
              <div className="heading__layout2 mb-12">
                <div className="flex items-center justify-center mb-8">
                  <div className="heading__icon text-white text-5xl">
                    <FaPills />
                  </div>
                </div>
                <h3 className="heading__title text-white text-3xl font-bold text-center mb-6">
                  Aplicaciones:
                </h3>
                <p className="heading__desc font-bold text-white text-lg text-center mb-8">
                  La estimulación magnética se ha convertido en una valiosa herramienta para la evaluación del sistema motor humano tanto en la salud como en la enfermedad. Actualmente está aprobado su uso para el tratamiento de la depresión, trastorno obsesivo compulsivo, adicciones, rehabilitación posterior a eventos vasculares cerebrales, tratamiento de dolor (fibromialgia, migraña) y en estudio para otros trastornos de difícil manejo.
                </p>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-3 col-md-3 col-sm-6 mb-6">
              <div className="feature-item text-center bg-white rounded-lg shadow-md p-3">
                <div className="feature__content">
                  <div className="feature__icon text-primary text-5xl mb-4 flex justify-center items-center">
                    <FaHeart />
                  </div>
                  <h4 className="feature__title text-gray-800 text-xl font-semibold">Depresión</h4>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-3 col-sm-6 mb-6">
              <div className="feature-item text-center bg-white rounded-lg shadow-md p-3">
                <div className="feature__content">
                  <div className="feature__icon text-primary text-5xl mb-4 flex justify-center items-center">
                    <FaUserMd />
                  </div>
                  <h4 className="feature__title text-gray-800 text-xl font-semibold">Estrés postraumático</h4>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-3 col-sm-6 mb-6">
              <div className="feature-item text-center bg-white rounded-lg shadow-md p-3">
                <div className="feature__content">
                  <div className="feature__icon text-primary text-5xl mb-4 flex justify-center items-center">
                    <FaAmbulance />
                  </div>
                  <h4 className="feature__title text-gray-800 text-xl font-semibold">Trastorno Obsesivo-Compulsivo</h4>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-3 col-sm-6 mb-6">
              <div className="feature-item text-center bg-white rounded-lg shadow-md p-3">
                <div className="feature__content">
                  <div className="feature__icon text-primary text-5xl mb-4 flex justify-center items-center">
                    <FaPills />
                  </div>
                  <h4 className="feature__title text-gray-800 text-xl font-semibold">Otros...</h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
