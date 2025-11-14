import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaStar, FaUserMd } from "react-icons/fa";
import { useAuth } from "../../Context/AuthProvider";
import AOS from "aos";
import "aos/dist/aos.css";
import "animate.css";
import { useSpring, animated } from "@react-spring/web";

const Home = () => {
  const [services, setServices] = useState([]);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 1000 }); // Initialize AOS
    fetch("/Data/winterPetServices.json")
      .then((res) => res.json())
      .then((data) => setServices(data.slice(0, 3)))
      .catch((error) => console.error("Error loading JSON:", error));
  }, []);

  const handleSeeAllClick = () => {
    if (user) navigate("/services");
    else navigate("/login");
  };

  // React Spring animation for Hero Slider
  const heroSpring = useSpring({
    from: { opacity: 0, transform: "translateY(-30px)" },
    to: { opacity: 1, transform: "translateY(0px)" },
    config: { duration: 1000 },
  });

  return (
    <div className="bg-base-100 text-base-content">

      {/* Hero Slider with React-Spring animation */}
      <animated.div style={heroSpring} className="carousel w-full h-[400px] md:h-[500px]">
        <div id="slide1" className="carousel-item relative w-full">
          <img src="/assets/slider1.jpg" className="w-full object-cover" alt="Winter Pet Slide 1" />
          <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
            <a href="#slide3" className="btn btn-circle">❮</a>
            <a href="#slide2" className="btn btn-circle">❯</a>
          </div>
        </div>
        <div id="slide2" className="carousel-item relative w-full">
          <img src="/assets/slider2.jpg" className="w-full object-cover" alt="Winter Pet Slide 2" />
          <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
            <a href="#slide1" className="btn btn-circle">❮</a>
            <a href="#slide3" className="btn btn-circle">❯</a>
          </div>
        </div>
        <div id="slide3" className="carousel-item relative w-full">
          <img src="/assets/slider3.jpg" className="w-full object-cover" alt="Winter Pet Slide 3" />
          <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
            <a href="#slide2" className="btn btn-circle">❮</a>
            <a href="#slide1" className="btn btn-circle">❯</a>
          </div>
        </div>
      </animated.div>

      {/* Popular Winter Care Services with AOS */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center mb-8 animate__animated animate__fadeInDown">
          Popular Winter Care Services
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map(service => (
            <div
              key={service.serviceId}
              className="card bg-base-200 shadow-md"
              data-aos="fade-up"
            >
              <figure>
                <img src={service.image} alt={service.serviceName} className="h-56 w-full object-cover" />
              </figure>
              <div className="card-body">
                <h3 className="card-title">{service.serviceName}</h3>
                <p className="text-sm text-gray-500">{service.category}</p>
                <div className="flex items-center gap-2 mt-2">
                  <FaStar className="text-yellow-400" />
                  <span>{service.rating}</span>
                </div>
                <p className="font-semibold text-lg mt-2">${service.price}</p>
                <div className="card-actions justify-end mt-4">
                  <Link to={`/services/${service.serviceId}`} className="btn btn-primary btn-sm">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <button onClick={handleSeeAllClick} className="btn btn-outline btn-primary">
            See All Services
          </button>
        </div>
      </section>

      {/* Winter Care Tips with Animate.css */}
      <section className="bg-base-200 py-12 animate__animated animate__fadeIn">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-6 animate__animated animate__fadeInUp">
            Winter Care Tips for Pets
          </h2>
          <ul className="list-disc list-inside space-y-3 text-left text-lg">
            <li>Keep your pets indoors during extreme cold.</li>
            <li>Use pet-safe moisturizers for dry paws and noses.</li>
            <li>Dress short-haired pets in warm coats for walks.</li>
            <li>Provide extra bedding and warm sleeping areas.</li>
            <li>Ensure fresh, unfrozen water is always available.</li>
          </ul>
        </div>
      </section>

      {/* Meet Our Expert Vets with AOS */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8 animate__animated animate__fadeInDown">
            Meet Our Expert Vets
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Dr. Laila Rahman", specialty: "Veterinary Dermatologist" },
              { name: "Dr. Arif Chowdhury", specialty: "Pet Nutritionist" },
              { name: "Dr. Nabila Karim", specialty: "Small Animal Surgeon" },
              { name: "Dr. Tanvir Hasan", specialty: "Winter Wellness Expert" },
            ].map((vet, idx) => (
              <div
                key={idx}
                className="card bg-base-100 shadow-md"
                data-aos="zoom-in"
              >
                <div className="card-body text-center flex flex-col items-center">
                  <FaUserMd className="text-5xl text-primary mb-4" />
                  <h3 className="text-xl font-semibold">{vet.name}</h3>
                  <p className="text-sm text-gray-500">{vet.specialty}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Testimonials with AOS */}
      <section className="bg-base-200 py-12">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-6 animate__animated animate__fadeInUp">
            What Pet Owners Are Saying
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                name: "Farzana Hossain",
                feedback: "The winter grooming service was amazing! My dog’s paws are finally soft and protected.",
              },
              {
                name: "Rafiul Islam",
                feedback: "Loved the coat fitting! My pup looks stylish and stays warm during walks.",
              },
              {
                name: "Nusrat Jahan",
                feedback: "The vet consultation gave me peace of mind. Great advice for winter nutrition!",
              },
              {
                name: "Tanvir Mahmud",
                feedback: "Quick booking, friendly staff, and cozy bedding. My cat sleeps like royalty!",
              },
            ].map((review, idx) => (
              <div
                key={idx}
                className="bg-base-100 p-6 rounded-lg shadow"
                data-aos="fade-up"
              >
                <p className="text-lg italic mb-4">“{review.feedback}”</p>
                <p className="text-right font-semibold text-primary">— {review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
