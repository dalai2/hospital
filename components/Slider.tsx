"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation } from "swiper/modules";
import Image from "next/image";
import { FaHeart, FaFlask, FaUserMd, FaHeartbeat, FaPills } from "react-icons/fa";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "./Slider.css";

const slides = [
  {
    title: "Somos Expertos en Salud Mental",
    description: "Sitio de investigación, tratamiento, orientación y consulta para la salud mental a lo largo de la vida",
    image: "/assets/images/sliders/1.jpg",
    features: [
      { icon: FaHeart, title: "Examinamos" },
      { icon: FaFlask, title: "Investigamos" },
      { icon: FaUserMd, title: "Capacitamos" },
      { icon: FaHeartbeat, title: "Ayudamos" },
    ],
  },
  {
    title: "Hacemos investigación y damos Capacitación",
    description: "En diversas áreas de la Salud Mental, incorporamos farmacoterapia y tecnología de punta, como la estimulación magnética transcraneal.",
    image: "/assets/images/sliders/2.jpg",
    features: [
      { icon: FaHeart, title: "Examinamos" },
      { icon: FaPills, title: "Investigamos" },
      { icon: FaHeartbeat, title: "Capacitamos" },
      { icon: FaFlask, title: "Ayudamos" },
    ],
  },
];

export default function Slider() {
  return (
    <section className="slider relative" style={{ marginTop: '140px', height: 'calc(100vh - 165px)', minHeight: '550px' }}>
      <Swiper
        modules={[Autoplay, EffectFade, Navigation]}
        spaceBetween={0}
        slidesPerView={1}
        effect="fade"
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        navigation={true}
        loop={true}
        className="h-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="slide-item relative h-full flex items-center">
              <div className="bg-img absolute inset-0 z-0">
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  className="object-cover"
                  priority={index === 0}
                />
                <div className="absolute inset-0 bg-white/40 z-[1]"></div>
              </div>
              <div className="container mx-auto px-4 relative z-10">
                <div className="row flex items-center">
                  <div className="col-sm-12 col-md-12 col-lg-12 col-xl-7">
                    <div className="slide__content">
                      <h2 className="slide__title text-4xl lg:text-5xl font-bold mb-4">
                        {slide.title}
                      </h2>
                      <p className="slide__desc text-lg lg:text-xl mb-8">
                        {slide.description}
                      </p>
                      <ul className="features-list flex flex-wrap gap-6 list-none mb-0">
                        {slide.features.map((feature, idx) => {
                          const Icon = feature.icon;
                          return (
                            <li key={idx} className="feature-item flex flex-col items-center">
                              <div className="feature__icon text-4xl mb-2">
                                <Icon />
                              </div>
                              <h2 className="feature__title text-lg font-semibold">
                                {feature.title}
                              </h2>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

