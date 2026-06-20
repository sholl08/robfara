import {
  FaWhatsapp,
  FaInstagram,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";

function Contact() {
  const phoneNumber = "6281568269039"; // Ganti nomor WA

  const message = encodeURIComponent(
    "Halo RobFara, saya ingin memesan kue."
  );

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <section
      id="contact"
      className="py-20 bg-white"
    >
      <div className="max-w-5xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-[#4E342E]">
          Hubungi Kami
        </h2>

        <p className="text-center text-gray-600 mt-3">
          Kami siap melayani pesanan dan pertanyaan Anda.
        </p>

        <div className="mt-12 grid md:grid-cols-2 gap-8">

          {/* Informasi Kontak */}
          <div className="space-y-6">

            <div className="flex items-start gap-4">
              <FaMapMarkerAlt className="text-[#8B5E3C] text-xl mt-1" />
              <div>
                <h3 className="font-semibold">
                  Alamat
                </h3>
                <p className="text-gray-600">
                  Isi alamat UMKM RobFara
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FaWhatsapp className="text-green-500 text-xl mt-1" />
              <div>
                <h3 className="font-semibold">
                  WhatsApp
                </h3>
                <p className="text-gray-600">
                  6281568269039
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FaInstagram className="text-pink-500 text-xl mt-1" />
              <div>
                <h3 className="font-semibold">
                  Instagram
                </h3>
                <p className="text-gray-600">
                  @robfara
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FaClock className="text-orange-500 text-xl mt-1" />
              <div>
                <h3 className="font-semibold">
                  Jam Operasional
                </h3>
                <p className="text-gray-600">
                  Senin - Minggu
                  <br />
                  08:00 - 20:00 WIB
                </p>
              </div>
            </div>

          </div>

          {/* CTA */}
          <div className="bg-[#FFF8E7] rounded-3xl p-8 shadow-md flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-[#4E342E]">
              Pesan Sekarang
            </h3>

            <p className="text-gray-600 mt-3">
              Hubungi kami melalui WhatsApp untuk melakukan pemesanan.
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-xl hover:opacity-90 transition"
            >
              <FaWhatsapp />
              Pesan via WhatsApp
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;