import type { Metadata } from "next";
import Image from "next/image";
import { FaUserMd, FaGraduationCap, FaAward } from "react-icons/fa";

export const metadata: Metadata = {
  title: "Especialistas - SitoCSM",
  description: "Conoce a nuestro equipo de especialistas en salud mental",
};

const specialists = [
  {
    name: "Dr. Especialista en Psiquiatría",
    specialty: "Psiquiatría General",
    description: "Especialista en diagnóstico y tratamiento de trastornos mentales",
    image: "https://via.placeholder.com/300x300/0ea5e9/ffffff?text=Especialista",
  },
  {
    name: "Dra. Especialista en Psicología",
    specialty: "Psicología Clínica",
    description: "Experta en psicoterapia y tratamiento psicológico",
    image: "https://via.placeholder.com/300x300/10b981/ffffff?text=Especialista",
  },
  {
    name: "Dr. Especialista en TMS",
    specialty: "Estimulación Magnética",
    description: "Especialista en tratamientos con estimulación magnética transcraneal",
    image: "https://via.placeholder.com/300x300/8b5cf6/ffffff?text=Especialista",
  },
];

export default function EspecialistasPage() {
  return (
    <main className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Nuestros Especialistas
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Contamos con un equipo multidisciplinario de profesionales altamente capacitados en salud mental
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {specialists.map((specialist, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden"
            >
              <div className="relative h-64">
                <Image
                  src={specialist.image}
                  alt={specialist.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <div className="text-primary text-2xl mb-2">
                  <FaUserMd />
                </div>
                <h2 className="text-xl font-semibold text-gray-800 mb-2">
                  {specialist.name}
                </h2>
                <p className="text-primary font-semibold mb-3 flex items-center gap-2">
                  <FaGraduationCap />
                  {specialist.specialty}
                </p>
                <p className="text-gray-600">{specialist.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gray-50 p-8 rounded-lg max-w-4xl mx-auto text-center">
          <div className="text-primary text-4xl mb-4 flex justify-center">
            <FaAward />
          </div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Especialistas Calificados
          </h2>
          <p className="text-gray-600 mb-6">
            Todos nuestros especialistas están certificados y cuentan con años de experiencia en el campo de la salud mental. Estamos comprometidos con brindar la mejor atención a nuestros pacientes.
          </p>
          <a
            href="/contacto"
            className="inline-block bg-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-primary-dark transition-colors"
          >
            Agendar Cita
          </a>
        </div>
      </div>
    </main>
  );
}

