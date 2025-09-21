// Services.jsx
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ServiceCard from "./servicesCart";

const Services = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetch("services.json")
      .then((res) => res.json())
      .then((data) => setServices(data));
  }, []);

  return (
    <div>
      <section className="bg-gradient-to-b from-white to-white py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          {/* Small Title */}
          <motion.h3
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-lg font-semibold text-orange-600 uppercase tracking-wider"
          >
            Services
          </motion.h3>

          {/* Main Title */}
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold text-gray-800 mt-2"
          >
            Our <span className="text-orange-500">Service Area</span>
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-gray-600 max-w-2xl mx-auto mt-4 leading-relaxed"
          >
            The majority have suffered alteration in some form, by injected
            humour, or randomised words which don't look even slightly
            believable.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <div className="max-w-6xl mx-auto px-4 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <ServiceCard key={service._id} service={service} />
        ))}
      </div>
    </div>
  );
};

export default Services;
