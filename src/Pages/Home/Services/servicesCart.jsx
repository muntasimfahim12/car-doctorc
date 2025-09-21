// ServiceCard.jsx
import React from "react";

const ServiceCard = ({ service }) => {
  const { title, img, price } = service;

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
      {/* Image */}
      <div className="overflow-hidden">
        <img
          src={img}
          alt={title}
          className="w-full h-56 object-cover transform hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-5 text-center">
        <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
        <p className="text-orange-600 font-bold text-lg mt-2">${price}</p>
      </div>
    </div>
  );
};

export default ServiceCard;
