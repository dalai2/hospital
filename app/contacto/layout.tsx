import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contacto - SitoCSM",
  description: "Contáctanos para más información sobre nuestros servicios",
};

export default function ContactoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

