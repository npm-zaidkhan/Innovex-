import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const testimonials = [
  {
    name: "CHRISTINE ROSE",
    position: "Director, Radical Orange Pty Ltd.",
    rating: 5,
    feedback:
      "Having been a host farmer for three seasons, we've seen firsthand the difference this internship makes in beginning farmers and host farms alike. Fresh energy and enthusiasm.",
    image: "https://via.placeholder.com/50", // Replace with actual image URL
  },
  {
    name: "JOHN DOE",
    position: "Farm Owner, Green Fields Ltd.",
    rating: 4,
    feedback:
      "Hosting young farmers brings new perspectives and innovation. It's a win-win for both experienced and new farmers.",
    image: "https://via.placeholder.com/50",
  },
];

const TestimonialSlider = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
  };

  return (
    <div className="testimonial-container">
      <div className="testimonial-content">
        <h5>Testimonials With Us</h5>
        <h2>What Clients Say?</h2>
        <Slider {...settings}>
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-slide">
              <p className="testimonial-text">“{testimonial.feedback}”</p>
              <div className="testimonial-profile">
                <img src={testimonial.image} alt={testimonial.name} />
                <div>
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.position}</p>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default TestimonialSlider;
