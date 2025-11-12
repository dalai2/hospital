"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { FaPhone, FaMapMarkerAlt, FaClock, FaFacebookF, FaTimes } from "react-icons/fa";
import { useStickyNavbar } from "@/hooks/useStickyNavbar";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isEmergencyPopupOpen, setIsEmergencyPopupOpen] = useState(false);
  const isSticky = useStickyNavbar();

  useEffect(() => {
    // Close popup when clicking outside
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        isEmergencyPopupOpen &&
        !target.closest(".miniPopup-emergency") &&
        !target.closest(".miniPopup-emergency-trigger")
      ) {
        setIsEmergencyPopupOpen(false);
      }
    };

    if (isEmergencyPopupOpen) {
      document.addEventListener("click", handleClickOutside);
      return () => document.removeEventListener("click", handleClickOutside);
    }
  }, [isEmergencyPopupOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`header header-layout1 bg-white shadow-md fixed top-0 left-0 right-0 z-50 transition-all ${isSticky ? "is-sticky" : ""}`}>
      {/* Topbar */}
      <div className="header-topbar text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-between">
            <ul className="contact__list flex flex-wrap items-center gap-4 text-sm mb-0 list-none">
              <li>
                <button
                  className="miniPopup-emergency-trigger hover:text-primary transition-colors"
                  type="button"
                  onClick={() => setIsEmergencyPopupOpen(!isEmergencyPopupOpen)}
                >
                  24/7 Llámanos
                </button>
                <div className={`miniPopup miniPopup-emergency text-center absolute bg-white text-gray-800 p-4 rounded shadow-lg mt-2 transition-all ${isEmergencyPopupOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-2 pointer-events-none"}`}>
                  <div className="emergency__icon text-primary text-3xl mb-2">
                    <FaPhone />
                  </div>
                  <a href="tel:+524774497695" className="phone__number text-primary font-semibold">
                    <FaPhone className="inline mr-2" /> <span>477 4497 695</span>
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2">
                <FaPhone style={{ color: '#788fc8' }} />
                <a href="tel:+524774497695" className="hover:text-primary transition-colors">
                  Teléfono: (477) 4497 695
                </a>
              </li>
              <li className="flex items-center gap-2">
                <FaMapMarkerAlt style={{ color: '#788fc8' }} />
                <span>Hospital Aranda de la Parra, León Gto.</span>
              </li>
              <li className="flex items-center gap-2">
                <FaClock style={{ color: '#788fc8' }} />
                <span>Lun - Sab: 9:00 am - 7:00 pm</span>
              </li>
            </ul>
            <div className="flex items-center">
              <ul className="social-icons flex items-center gap-3 list-none mb-0">
                <li>
                  <a
                    href="https://www.facebook.com/SitocSM-102991079099119"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors"
                    style={{ color: '#86af74' }}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#ffffff'}
                    onMouseLeave={(e) => e.currentTarget.style.color = '#86af74'}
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

      {/* Navigation */}
      <nav className="navbar bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            <Link href="/" className="navbar-brand">
              <Image
                src="/assets/images/logo/logo-dark.png"
                alt="SitoCSM Logo"
                width={150}
                height={50}
                className="h-12 w-auto"
              />
            </Link>

            <button
              className="navbar-toggler lg:hidden"
              type="button"
              onClick={toggleMobileMenu}
              aria-label="Toggle menu"
            >
              <span className="menu-lines">
                <span className={`block w-6 h-0.5 bg-gray-800 mb-1 transition-all ${isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
                <span className={`block w-6 h-0.5 bg-gray-800 mb-1 transition-all ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
                <span className={`block w-6 h-0.5 bg-gray-800 transition-all ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
              </span>
            </button>

            <div
              className={`navbar-collapse ${isMobileMenuOpen ? "flex" : "hidden lg:flex"} absolute lg:relative top-full left-0 w-full lg:w-auto bg-white lg:bg-transparent shadow-lg lg:shadow-none z-50`}
              id="mainNavigation"
            >
              <ul className="navbar-nav flex flex-col lg:flex-row items-start lg:items-center gap-4 lg:ml-auto py-4 lg:py-0 px-4 lg:px-0 list-none">
                <li className="nav__item">
                  <Link href="/" className="nav__item-link text-gray-800 hover:text-primary transition-colors font-medium" onClick={closeMobileMenu}>
                    Inicio
                  </Link>
                </li>
                <li className="nav__item">
                  <Link href="/quienessomos" className="nav__item-link text-gray-800 hover:text-primary transition-colors font-medium" onClick={closeMobileMenu}>
                    Quienes Somos
                  </Link>
                </li>
                <li className="nav__item">
                  <Link href="/servicios" className="nav__item-link text-gray-800 hover:text-primary transition-colors font-medium" onClick={closeMobileMenu}>
                    Servicios
                  </Link>
                </li>
                <li className="nav__item">
                  <Link href="/blog" className="nav__item-link text-gray-800 hover:text-primary transition-colors font-medium" onClick={closeMobileMenu}>
                    Blog
                  </Link>
                </li>
                <li className="nav__item">
                  <Link href="/estimulacionmagnetica" className="nav__item-link text-gray-800 hover:text-primary transition-colors font-medium" onClick={closeMobileMenu}>
                    Estimulación Magnética
                  </Link>
                </li>
                <li className="nav__item">
                  <Link href="/contacto" className="nav__item-link text-gray-800 hover:text-primary transition-colors font-medium" onClick={closeMobileMenu}>
                    Contacto
                  </Link>
                </li>
              </ul>
              <button
                className="close-mobile-menu block lg:hidden absolute top-4 right-4 text-gray-800 hover:text-primary"
                onClick={closeMobileMenu}
                aria-label="Close menu"
              >
                <FaTimes className="text-2xl" />
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

