"use client";

import { useState } from "react";
import { FaPhone, FaMapMarkerAlt, FaClock, FaEnvelope, FaUser } from "react-icons/fa";
import { validateContactForm, type FormErrors } from "@/lib/validation";

export default function ContactoPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    const validationErrors = validateContactForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    setSubmitMessage("Enviando...");

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      // In a real app, you would send this to your API
      // const response = await fetch('/api/contact', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData),
      // });

      setSubmitMessage("Gracias por contactarnos. Nos pondremos en contacto contigo pronto.");
      setFormData({ name: "", email: "", phone: "", message: "" });
      
      // Clear message after 5 seconds
      setTimeout(() => {
        setSubmitMessage("");
      }, 5000);
    } catch (error) {
      setSubmitMessage("Hubo un error al enviar el mensaje. Por favor intenta de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };

  return (
    <main>
      {/* Google Map */}
      <section className="google-map py-0 h-[500px]">
        <iframe
          frameBorder="0"
          height="500"
          width="100%"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.65669067324!2d-101.68349358466682!3d21.12624898981796!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x842bbf0cfb3510db%3A0x4f041cca7c9d6540!2sHospital%20Aranda%20de%20la%20Parra!5e0!3m2!1ses-419!2smx!4v1655224255455!5m2!1ses-419!2smx"
          className="w-full h-full"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>

      {/* Contact Form */}
      <section className="contact-layout1 pt-0 mt--100 relative z-10 pb-16">
        <div className="container mx-auto px-4">
          <div className="row">
            <div className="col-12">
              <div className="contact-panel flex flex-col lg:flex-row overflow-hidden">
                {/* Form */}
                <form
                  className="contact-panel__form flex-1 p-8 lg:p-12"
                  onSubmit={handleSubmit}
                >
                  <div className="row">
                    <div className="col-sm-12 mb-6">
                      <h4 className="contact-panel__title text-2xl font-bold text-gray-800 mb-4">
                        ¿Cómo podemos ayudar?
                      </h4>
                      <p className="contact-panel__desc text-gray-600 mb-8">
                        Para cualquier duda o aclaración no dude en contactarnos, con gusto lo atenderemos.
                      </p>
                    </div>
                    <div className="col-sm-6 col-md-6 col-lg-6 mb-4">
                      <div className="form-group relative">
                        <FaUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                          type="text"
                          className={`form-control w-full pl-12 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent ${
                            errors.name ? "border-red-500" : "border-gray-300"
                          }`}
                          placeholder="Nombre"
                          id="contact-name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                        />
                        {errors.name && (
                          <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                        )}
                      </div>
                    </div>
                    <div className="col-sm-6 col-md-6 col-lg-6 mb-4">
                      <div className="form-group relative">
                        <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                          type="email"
                          className={`form-control w-full pl-12 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent ${
                            errors.email ? "border-red-500" : "border-gray-300"
                          }`}
                          placeholder="Email"
                          id="contact-email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                        />
                        {errors.email && (
                          <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                        )}
                      </div>
                    </div>
                    <div className="col-12 mb-4">
                      <div className="form-group relative">
                        <FaEnvelope className="absolute left-4 top-4 text-gray-400" />
                        <textarea
                          className={`form-control w-full pl-12 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent ${
                            errors.message ? "border-red-500" : "border-gray-300"
                          }`}
                          placeholder="Mensaje"
                          id="contact-message"
                          name="message"
                          rows={5}
                          value={formData.message}
                          onChange={handleChange}
                        ></textarea>
                        {errors.message && (
                          <p className="text-red-500 text-sm mt-1">{errors.message}</p>
                        )}
                      </div>
                      {submitMessage && (
                        <div
                          className={`mt-4 p-4 rounded-lg ${
                            submitMessage.includes("error")
                              ? "bg-red-50 text-red-800 border border-red-200"
                              : "bg-green-50 text-green-800 border border-green-200"
                          }`}
                        >
                          {submitMessage}
                        </div>
                      )}
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn btn__secondary btn__rounded btn__block w-full mt-6 bg-primary text-white px-8 py-4 rounded-full font-semibold hover:bg-primary-dark transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <span>{isSubmitting ? "Enviando..." : "Enviar"}</span>
                        {!isSubmitting && (
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                          </svg>
                        )}
                      </button>
                    </div>
                  </div>
                </form>

                {/* Contact Info Panel */}
                <div className="contact-panel__info flex flex-col justify-between text-white relative">
                  <div>
                    <h4 className="contact-panel__title mb-4">Contacto</h4>
                    <p className="contact-panel__desc mb-8">
                      No dude en contactarnos será un placer atenderlo
                    </p>
                  </div>
                  <div>
                    <ul className="contact__list list-none space-y-4 mb-8">
                      <li className="flex items-start gap-3">
                        <FaPhone className="text-xl mt-1" />
                        <a href="tel:+524774497695" className="hover:underline">
                          Teléfono: (477) 4497 695
                        </a>
                      </li>
                      <li className="flex items-start gap-3">
                        <FaMapMarkerAlt className="text-xl mt-1" />
                        <span>Hidalgo 329,TP 23, Centro, C.P. 37000 León, Gto., México</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <FaEnvelope className="text-xl mt-1" />
                        <a href="mailto:info@sitocsm.com" className="hover:underline">
                          info@sitocsm.com
                        </a>
                      </li>
                      <li className="flex items-start gap-3">
                        <FaClock className="text-xl mt-1" />
                        <span>Lunes - Sáb: 9:00 am - 19:00 pm</span>
                      </li>
                    </ul>
                    <a
                      href="tel:+524774497695"
                      className="btn btn__white btn__rounded btn__outlined inline-block bg-white text-primary px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
                    >
                      Llámanos
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
