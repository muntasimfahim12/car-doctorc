import React, { useState } from "react";
import img1 from "../../../assets/1.jpg";
import img2 from "../../../assets/2.jpg";
import img3 from "../../../assets/3.jpg";
import img4 from "../../../assets/4.jpg";
import img5 from "../../../assets/5.jpg";
import img6 from "../../../assets/6.jpg";

const Banner = () => {
  const images = [img4, img2, img3,img1 , img5, img6];
  const [current, setCurrent] = useState(0);
  const length = images.length;

  const prevSlide = () => {
    setCurrent(current === 0 ? length - 1 : current - 1);
  };

  const nextSlide = () => {
    setCurrent(current === length - 1 ? 0 : current + 1);
  };

  return (
    <div className="relative w-full h-[500px] overflow-hidden rounded-lg">
      {/* Slides */}
      {images.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            index === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          {/* Image */}
          <img
            src={img}
            alt={`Slide ${index}`}
            className="w-full h-full object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/60"></div>

          {/* Text */}
          {index === current && (
            <div className="absolute inset-0 flex flex-col justify-center px-10 md:px-20 text-white space-y-4">
              <h1 className="text-3xl md:text-5xl font-bold leading-tight">
                Affordable <br /> Price For Car Servicing
              </h1>
              <p className="text-gray-200 max-w-xl">
                There Are Many Variations Of Passages Of Available, But The
                Majority Have Suffered Alteration In Some Form
              </p>

              <div className="flex gap-4">
                <button className="px-5 py-2 bg-red-500 rounded-md font-medium hover:bg-red-600 transition">
                  Discover More
                </button>
                <button className="px-5 py-2 border border-white rounded-md font-medium hover:bg-white hover:text-black transition">
                  Latest Project
                </button>
              </div>
            </div>
          )}
        </div>
      ))}

      {/* Left Arrow */}
      <button
        onClick={prevSlide}
        className="absolute bottom-20 right-4 bg-white/80 hover:bg-white text-black p-3 rounded-full shadow-md transition z-20"
      >
        ❮
      </button>

      {/* Right Arrow */}
      <button
        onClick={nextSlide}
        className="absolute bottom-4 right-4 bg-red-500 hover:bg-red-600 text-white p-3 rounded-full shadow-md transition z-20"
      >
        ❯
      </button>

      {/* Dots */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {images.map((_, index) => (
          <span
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full cursor-pointer transition ${
              index === current ? "bg-red-500 scale-110" : "bg-gray-300"
            }`}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default Banner;
