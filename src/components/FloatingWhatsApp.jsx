import { FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";

function FloatingWhatsApp() {
  const phoneNumber = "6281568269039";

  const message = encodeURIComponent(
    "Halo RobFara, saya tertarik dengan produk yang tersedia."
  );

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hubungi melalui WhatsApp"
      whileHover={{
        scale: 1.1,
        rotate: 5,
      }}
      whileTap={{
        scale: 0.9,
      }}
      transition={{
        duration: 0.2,
      }}
      className="
        fixed
        bottom-6
        right-6
        z-50
        bg-[#25D366]
        text-white
        p-4
        rounded-full
        shadow-lg
      "
    >
      <FaWhatsapp size={30} />
    </motion.a>
  );
}

export default FloatingWhatsApp;