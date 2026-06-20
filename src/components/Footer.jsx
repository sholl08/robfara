import {
  FaWhatsapp,
  FaInstagram,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#4E342E] text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid md:grid-cols-3 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold">
              RobFara
            </h2>

            <p className="mt-4 text-gray-300 leading-7">
              Menyediakan aneka kue kering dan kue basah
              berkualitas dengan cita rasa rumahan.
            </p>
          </div>

          {/* Navigasi */}
          <div>
            <h3 className="font-semibold text-lg mb-4">
              Navigasi
            </h3>

            <ul className="space-y-2">
              <li>
                <a
                  href="#hero"
                  className="hover:text-[#D4A373]"
                >
                  Beranda
                </a>
              </li>

              <li>
                <a
                  href="#products"
                  className="hover:text-[#D4A373]"
                >
                  Produk
                </a>
              </li>

              <li>
                <a
                  href="#about"
                  className="hover:text-[#D4A373]"
                >
                  Tentang Kami
                </a>
              </li>

              <li>
                <a
                  href="#contact"
                  className="hover:text-[#D4A373]"
                >
                  Kontak
                </a>
              </li>
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h3 className="font-semibold text-lg mb-4">
              Hubungi Kami
            </h3>

            <div className="space-y-3">

              <div className="flex items-center gap-3">
                <FaWhatsapp />
                <span> +6281568269039 </span>
              </div>

              <div className="flex items-center gap-3">
                <FaInstagram />
                <span>@robfara</span>
              </div>

              <div className="flex items-center gap-3">
                <FaMapMarkerAlt />
                <span>Kesrogan Rt 01/ Rw 02, Desa Pagergunung, Kecamatan Wanayasa, Kabupaten Banjarnegara</span>
              </div>

            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-gray-600 mt-10 pt-6 text-center text-sm text-gray-300">
          © {year} RobFara. All rights reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;