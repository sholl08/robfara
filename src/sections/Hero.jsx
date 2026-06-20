import { FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";
import { fadeInUp } from "../utils/animations";

function Hero() {
  const phoneNumber = "6281568269039"; // Ganti dengan nomor WA RobFara

  const message = encodeURIComponent(
    "Halo RobFara, saya ingin memesan kue."
  );

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <section
      id="hero"
      className="
        min-h-screen
        bg-gradient-to-b
        from-[#FFF8E7]
        to-[#FFFDF8]
        flex
        items-center
      "
    >
      <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">

        {/* Hero Text */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          

          <p className="text-[#D4A373] font-semibold mb-3">
            🍰 Kue Kering & Kue Basah Premium
          </p>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#4E342E] leading-tight">
            Kelezatan Kue Rumahan dari{" "}
            <span className="text-[#8B5E3C]">
              RobFara
            </span>
          </h1>

          <p className="mt-6 text-gray-600 text-lg leading-8">
            Nikmati aneka kue kering dan kue basah
            berkualitas dengan cita rasa rumahan
            yang lezat, cocok untuk keluarga,
            hampers, dan berbagai acara spesial.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">

            <motion.a
              href="#products"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="
                px-6 py-3
                rounded-xl
                bg-[#8B5E3C]
                text-white
                font-medium
                shadow-md
              "
            >
              Lihat Produk
            </motion.a>

            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="
                px-6 py-3
                rounded-xl
                bg-[#25D366]
                text-white
                font-medium
                flex
                items-center
                gap-2
                shadow-md
              "
            >
              <FaWhatsapp />
              Pesan via WhatsApp
            </motion.a>

          </div>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <motion.img
            src="/images/hero/brownies.jpg"
            alt="Produk unggulan RobFara"
            whileHover={{
              scale: 1.03,
            }}
            transition={{
              duration: 0.3,
            }}
            className="
              w-full
              max-w-lg
              h-auto
              rounded-3xl
              object-cover
              shadow-[0_20px_50px_rgba(0,0,0,0.15)]
            "
          />
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;