import Image from "next/image";

export default function WhatsAppButton() {
  return (
    <div className="fixed right-5 bottom-5 z-50 w-[70px] h-[140px]">
      <a
        href="https://api.whatsapp.com/send?phone=524774497695"
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full h-full"
        aria-label="Contactar por WhatsApp"
      >
        <Image
          src="http://s2.accesoperu.com/logos/btn_whatsapp.png"
          alt="WhatsApp"
          width={70}
          height={140}
          className="w-full h-full object-contain"
        />
      </a>
    </div>
  );
}

