import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

function ProductCard({ product }) {
  const phoneNumber = "6281568269039"; // Ganti nomor WA RobFara

  const message = encodeURIComponent(
    `Halo RobFara, saya ingin memesan ${product.name}.`
  );

  const whatsappUrl =
    `https://wa.me/${phoneNumber}?text=${message}`;

  const formattedPrice = new Intl.NumberFormat(
    "id-ID",
    {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }
  ).format(product.price);

  return (
    <motion.div
      whileHover={{
        scale: 1.03,
        y: -5,
      }}
      transition={{
        duration: 0.2,
        ease: "easeOut",
      }}
      className="
        bg-white
        rounded-2xl
        shadow-md
        overflow-hidden
        hover:shadow-xl
      "
    >
      {/* Gambar Produk */}
      <div className="relative">
        {product.featured && (
          <span
            className="
              absolute
              top-3
              left-3
              bg-red-500
              text-white
              text-xs
              font-medium
              px-3
              py-1
              rounded-full
              z-10
            "
          >
            ⭐ Best Seller
          </span>
        )}

        {product.isNew && (
          <span
            className="
              absolute
              top-3
              right-3
              bg-green-500
              text-white
              text-xs
              font-medium
              px-3
              py-1
              rounded-full
              z-10
            "
          >
            🆕 Baru
          </span>
        )}

        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="
            w-full
            h-56
            object-cover
          "
        />
      </div>

      {/* Konten */}
      <div className="p-5">
        <span className="text-sm text-[#D4A373]">
          {product.category}
        </span>

        <h3 className="text-xl font-semibold mt-2 text-[#4E342E]">
          {product.name}
        </h3>

        <p className="text-gray-600 text-sm mt-2 min-h-[48px]">
          {product.description}
        </p>

        <div className="mt-5 flex items-center justify-between">
          <span className="font-bold text-lg text-[#8B5E3C]">
            {formattedPrice}
          </span>

          <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="
              bg-[#25D366]
              text-white
              px-4
              py-2
              rounded-xl
              flex
              items-center
              gap-2
              shadow-md
              hover:opacity-90
              transition
            "
          >
            <FaWhatsapp />
            Pesan
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}

export default ProductCard;