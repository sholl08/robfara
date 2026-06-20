import { FaStar } from "react-icons/fa";

function TestimonialCard({ testimonial }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition duration-300">
      
      <div className="flex gap-1 text-yellow-400 mb-4">
        {[...Array(testimonial.rating)].map((_, index) => (
          <FaStar key={index} />
        ))}
      </div>

      <p className="text-gray-600 italic">
        "{testimonial.message}"
      </p>

      <div className="mt-4">
        <h4 className="font-semibold text-[#4E342E]">
          {testimonial.name}
        </h4>
      </div>
    </div>
  );
}

export default TestimonialCard;