import type { Metadata } from "next";
import Image from "next/image";
import { FaPhone, FaCheckCircle, FaLongArrowAltDown } from "react-icons/fa";
import { FAQItem } from "@/components/FAQAccordion";

export const metadata: Metadata = {
  title: "Servicios - SitoCSM",
  description: "Nuestros servicios en salud mental",
};

const services = [
  "Valoración del desarrollo normal",
  "Valoración del examen mental",
  "Diagnóstico de trastornos Mentales",
  "Consulta psiquiátrica",
  "Tratamiento: Psicofarmacológico y Psicoterapia",
  "Orientación en salud mental",
  "Psicofarmacológico",
  "Psicoterapéutica",
  "Estimulación Magnética Transcraneal",
  "Circulo de Seguridad para padres COSP (programada de crianza basado en el apego) grupal o individual",
  "Investigación",
  "Cursos académicos para público en general",
];

const faqs = [
  {
    question: "¿Cómo saber si lo que sucede con mi hijo es parte del desarrollo emocional normal o no?",
    answer: `Existen diferentes tipos de emociones todas ellas normales las cuales nos ayudan a contender con lo que ocurre en nuestro día, como adultos sabemos identificarlas y las interpretamos como "positivas o negativas" pero todas tienen una función específica.

Las niñas y niños aprenden de sus padres, cuidadores o adultos con los que conviven a regularlas.

Las emociones primarias o básicas son: alegría, ira, miedo, asco, tristeza, sorpresa.

A lo largo de los primeros años de vida, los niños manifiestan distintos estilos emocionales al presentar temperamentos variables y a formar vínculos emocionales con sus padres o cuidadores.

Es importante que como adultos aprendamos a identificar qué emociones nos cuesta más trabajo regular o nos generan mayor incomodidad. Para de esta manera poder ayudar a los pequeños a reconocerlas y regularlas.

ANSIEDAD:

Desarrollo normal y desviaciones de la ansiedad.

Durante la infancia es normal que los niños y niñas presenten periodos de temor o fobias específicas, como la obscuridad, los monstruos, insectos, rayos y truenos.

La ansiedad, es la variante humana del signo universal que alerta al organismo frente al peligro y que organiza el sistema específico de las especies y adecua situacionalmente las defensas.

Es un afecto primario, que pone en marcha los mecanismos intrapsíquicos originados en ella (la forma en la que las personas aprenden a reaccionar a situaciones de riesgo). Es un desasosiego generado por la preocupación ante lo que puede suceder, la inquietud o aprensión ante un posible acontecimiento futuro.

Es muy común tomar los extremos sobre ésta emoción que presentan las niñas, niños y adolescentes:
Normalizando o pasando por alto la ansiedad: "ya aprenderá", "es parte de la edad", "con el tiempo se quitará", "pasada la adolescencia curará".
Mientras que en el otro extremo se considera negativa: "tiene una personalidad débil", "está muy enfermo", "que desgracia, desde pequeño está sufriendo".

La ansiedad tiene funciones de:
● Contrarrestar esperanzas extravagantes o exageradas.
● Hacernos cautelosos y vigilantes.
● Impedir el desarrollo del exceso de confianza.

El miedo es un estado emocional generado por situaciones inesperadas que con frecuencia paraliza las defensas, movilizando la actividad mental de las personas.
Puesto que se trata de una emoción en la que se mezcla el temor con las habilidades individuales puede inspirar a las personas a generar respuestas psicológicas o conductuales sorprendentes que van más allá de la comprensión del suceso.

Sólo un experto en desarrollo podrá indicar el estado de gravedad o la normalidad de la ansiedad, que no debe ser confundida con el temor o fobias en la infancia.`,
  },
  {
    question: "¿Cómo reconozco si tengo un problema de salud mental?",
    answer: `Cuando tengo cambios de comportamiento o del estado de ánimo que persisten, a veces sin motivo aparente.
Por ejemplo si me siento triste, enojado o apático la mayor parte del día por más de dos semanas.

Cuando los síntomas comienzan a afectar la esfera social, laboral, académica o familiar.

Cuando el estado de ánimo interfiere con mis patrones de sueño, alimentación, actividad física y con mis deseos de hacer las cosas que me gustan; o ya no disfruto lo que antes sí disfrutaba.

Cuando mi capacidad de juicio y de tomar decisiones se ve afectada, o si alguno de mis sentidos presenta alteraciones o distorsiones de la realidad.
Por ejemplo veo o escucho cosas que nadie más percibe.

Cuando los síntomas causen pensamientos o conductas de riesgo para mí o para los demás.
Por ejemplo deseos de hacerme daño o hacerle daño a otros, querer morir o practicarme autolesiones, planes o ideación suicida o de violencia hacia otros.

Cuando utilizo sustancias psicoactivas para sentirme mejor como alcohol, tabaco y otras "recreativas" que causan riesgo para mi salud.`,
  },
  {
    question: "¿Puede un médico general o familiar tratar los trastornos de salud mental?",
    answer: `Sí, su función es poder investigar y detectar esos trastornos en forma temprana (o tardía) mediante la elaboración de un adecuado interrogatorio e historia clínica,
realizar un diagnóstico apropiado e incluso comenzar el tratamiento y darle seguimiento; reconociendo en qué casos es necesario derivar al paciente al psiquiatra.

Otra de sus responsabilidades es educar a los pacientes acerca de lo importante que es la salud mental tanto como la física, eliminando así los prejuicios que siempre han existido. De esta forma pueden vencer la resistencia del paciente a recibir un tratamiento.

Siempre es bueno que los médicos sepan reconocer sus limitaciones y derivar al especialista a sus pacientes por el bien de su salud.`,
  },
  {
    question: "¿Qué es un trastorno mental grave?",
    answer: `Un trastorno mental grave se define como un padecimiento mental de duración prolongada que conlleva un grado variable de discapacidad y disfunción social; que puede progresar, recaer y volverse crónico.

Puede definirse por el tipo de diagnóstico, la duración de la enfermedad y el tratamiento, y la presencia de discapacidad.

Los diagnósticos que se definen de esta forma son:
• los trastornos psicóticos (es decir aquellos donde encontramos alteraciones en la percepción de la realidad) cómo la esquizofrenia y los trastornos delirantes.
• Trastornos afectivos o del humor graves cómo, el trastorno bipolar, el episodio depresivo con síntomas psicóticos, el episodio depresivo grave, crónico y/o recurrente.

Cuando hablamos de duración de la enfermedad nos referimos a aquellas que persisten por mas de dos años sin mejoría; a pesar del adecuado tratamiento y seguimiento, y apego al mismo por parte del paciente.

La presencia de discapacidad se refiere a la existencia de disfunción global moderada o severa que afecta el trabajo, la vida social y/o familiar.`,
  },
  {
    question: "¿En qué casos de trastornos mentales se debe derivar al especialista?",
    answer: `*Aquellos que comienzan en la infancia o adolescencia principalmente para diagnóstico.
*Trastornos del neurodesarrollo como:
Trastorno por déficit de atención e hiperactividad
Trastorno del espectro autista
Discapacidad intelectual con problemas de conducta
Trastornos de conducta (trastorno oposicionista desafiante y trastorno disocial)

*Aquellos trastornos leves o moderados que posterior a un ciclo de tratamiento no responden al mismo.
*Cuando nos encontremos frente a un trastorno mental grave o tengamos sospecha de él.

**Recordar que todos los trastornos mentales tienen un mejor pronóstico cuando se acompañan de un proceso terapéutico y/o farmacológico sin importar su gravedad.`,
  },
];

export default function ServiciosPage() {
  return (
    <main>
      {/* Page Title */}
      <section
        className="page-title page-title-layout2 text-center pb-0 relative"
        style={{ marginTop: '200px', minHeight: '400px' }}
      >
        <div className="absolute inset-0 z-0">
          <Image
            src="/assets/images/banners/5.jpg"
            alt="Servicios background"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="container relative z-10">
          <div className="row">
            <div className="col-sm-12 col-md-12 col-lg-12 col-xl-8 offset-xl-2">
              <div className="pagetitle__icon">
                <i className="icon-microscope"></i>
              </div>
              <h1 className="pagetitle__heading" style={{ color: '#ffffff', textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>Servicios</h1>
              <p className="pagetitle__desc mb-30" style={{ color: '#ffffff', textShadow: '1px 1px 2px rgba(0,0,0,0.8)' }}></p>
              <div className="flex justify-center mt-8">
                <a href="#content" className="scroll-down inline-flex items-center justify-center w-16 h-16 bg-white rounded-full text-green-600 hover:bg-green-100 transition-all shadow-lg">
                  <FaLongArrowAltDown className="text-2xl" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section id="content" className="py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="row">
            <div className="col-sm-12 col-md-12 col-lg-8">
              <div className="widget widget-services mb-12">
                <h5 className="widget__title text-2xl font-bold text-gray-800 mb-6">Servicios:</h5>
                <div className="widget-content">
                  <ul className="list-none mb-0 space-y-3">
                    {services.map((service, index) => (
                      <li key={index} className="text-gray-700">
                        {service}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="col-sm-12 col-md-12 col-lg-4">
              <aside className="sidebar sticky top-48">
                <div className="widget widget-help bg-gradient-to-br from-secondary to-secondary-dark text-white p-8 rounded-lg relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="widget-content relative z-10">
                    <div className="widget__icon text-5xl mb-4 text-center">
                      <FaPhone />
                    </div>
                    <h4 className="widget__title text-2xl font-bold mb-4 text-center">Consultas</h4>
                    <p className="widget__desc mb-6 text-center">
                      Para más información o reservar una consulta favor de llamarnos, con gusto lo atenderemos.
                    </p>
                    <a
                      href="tel:+524774497695"
                      className="phone__number flex items-center justify-center gap-2 text-xl font-semibold hover:underline"
                    >
                      <FaPhone />
                      <span>477 4497 695</span>
                    </a>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Title Section */}
      <section className="page-title page-title-layout5 py-12 relative" style={{ minHeight: '300px' }}>
        <div className="absolute inset-0 z-0">
          <Image
            src="/assets/images/backgrounds/6.jpg"
            alt="FAQ background"
            fill
            className="object-cover"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="row justify-center">
            <div className="col-12">
              <h1 className="pagetitle__heading text-5xl font-bold text-white text-left ml-16">
                PREGUNTAS Y RESPUESTAS
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Content Section */}
      <section className="faq py-16">
        <div className="container mx-auto px-4">
          <div className="row">
            <div className="col-sm-12 col-md-12 col-lg-4 mb-8 lg:mb-0">
              <aside className="sidebar">
                <div className="widget widget-schedule bg-white p-6 rounded-lg shadow-md">
                  <div className="widget-content">
                    <div className="widget__icon text-primary text-4xl mb-4 text-center">
                      <FaPhone />
                    </div>
                    <h4 className="widget__title text-xl font-bold mb-4 text-center">Horarios de Trabajo</h4>
                    <ul className="time__list list-none space-y-3">
                      <li className="flex justify-between">
                        <span className="font-semibold">Lunes - Viernes</span>
                        <span>9:00 - 7:00 pm</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="font-semibold">Sábado</span>
                        <span>9:00 - 7:00 pm</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="font-semibold">Domingo</span>
                        <span>Cerrado</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </aside>
            </div>

            <div className="col-sm-12 col-md-12 col-lg-8">
              <div className="accordion space-y-4" id="accordion">
                {faqs.map((faq, index) => (
                  <FAQItem
                    key={index}
                    question={faq.question}
                    answer={faq.answer}
                    id={`faq-${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

