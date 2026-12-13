import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const slides = [
  {
    className: "s1",
    icon: "fa-basket-shopping",
    title: "Fresh groceries delivered to your door",
    text: "Fruits, vegetables, dairy and much more at the best prices.",
    link: "/products",
    button: "Shop Now",
  },
  {
    className: "s2",
    icon: "fa-tags",
    title: "Big deals on your favorite brands",
    text: "Discover top brands and save more on every order.",
    link: "/brands",
    button: "Browse Brands",
  },
  {
    className: "s3",
    icon: "fa-layer-group",
    title: "Everything you need in one place",
    text: "Electronics, fashion, home and beauty - all in one store.",
    link: "/categories",
    button: "View Categories",
  },
];

function HeroSlider() {
  const [index, setIndex] = useState(0);

  // Change the slide every 4 seconds
  useEffect(
    function () {
      const timer = setInterval(function () {
        setIndex(function (old) {
          return (old + 1) % slides.length;
        });
      }, 4000);
      return function () {
        clearInterval(timer);
      };
    },
    []
  );

  const slide = slides[index];

  return (
    <div className="hero-slider">
      <div className={"hero-slide " + slide.className}>
        <i className={"fa-solid hero-icon " + slide.icon}></i>
        <h1>{slide.title}</h1>
        <p className="fs-5">{slide.text}</p>
        <div>
          <Link to={slide.link} className="btn btn-light fw-semibold">
            {slide.button}
          </Link>
        </div>
      </div>

      <div className="hero-dots">
        {slides.map(function (s, i) {
          return (
            <button
              key={i}
              className={"hero-dot" + (i === index ? " active" : "")}
              onClick={() => setIndex(i)}
              aria-label={"Slide " + (i + 1)}
            ></button>
          );
        })}
      </div>
    </div>
  );
}

export default HeroSlider;
