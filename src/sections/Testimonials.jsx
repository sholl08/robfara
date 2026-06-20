import { testimonials } from "../data/testimonials";
import TestimonialCard from "../components/TestimonialCard";

function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-20 bg-[#FFF8E7]"
    >
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-[#4E342E]">
          Testimoni Pelanggan
        </h2>

        <p className="text-center text-gray-600 mt-3">
          Kepuasan pelanggan adalah prioritas kami.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default Testimonials;