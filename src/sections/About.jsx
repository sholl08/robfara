import { FaCheckCircle } from "react-icons/fa";

function About() {
  const advantages = [
    "Bahan berkualitas dan higienis",
    "Dibuat fresh setiap hari",
    "Cocok untuk berbagai acara",
    "Harga terjangkau",
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Gambar */}
        <div className="flex justify-center">
          <img
            src="/images/about/about.jpeg"
            alt="Produksi kue RobFara"
            className="w-full max-w-md rounded-3xl shadow-lg object-cover"
          />
        </div>

        {/* Konten */}
        <div>
          <p className="text-[#D4A373] font-semibold">
            Tentang Kami
          </p>

          <h2 className="text-4xl font-bold text-[#4E342E] mt-2">
            RobFara Bakery
          </h2>

          <p className="mt-6 text-gray-600 leading-8">
            RobFara merupakan UMKM yang bergerak di bidang
            penjualan aneka kue kering dan kue basah dengan
            cita rasa rumahan yang lezat dan berkualitas.
            Kami berkomitmen menghadirkan produk terbaik
            untuk keluarga dan momen spesial Anda.
          </p>

          <div className="mt-8 space-y-4">
            {advantages.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3"
              >
                <FaCheckCircle className="text-green-500" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;