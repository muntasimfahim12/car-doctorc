import person from "../../../assets/about/person.jpg";
import parts from "../../../assets/about/parts.jpg";

const About = () => {
  return (
    <section className="relative bg-white overflow-hidden">
      {/* Layout Container */}
      <div className="container mx-auto flex flex-col-reverse lg:flex-row items-center lg:items-start gap-12 lg:gap-24 px-6 lg:px-20 py-24 relative z-10">
        
        {/* Left Side: Images */}
        <div className="relative group w-full max-w-lg flex justify-center lg:justify-start">
          <img
            src={person}
            className="w-64 sm:w-80 md:w-96 lg:w-full rounded-2xl shadow-2xl transform transition-transform duration-500 group-hover:scale-105"
            alt="Mechanic"
          />
          <img
            src={parts}
            className="absolute -bottom-10 -right-10 w-24 sm:w-32 lg:w-56 rounded-xl shadow-xl border-4 border-white"
            alt="Parts"
          />
        </div>

        {/* Right Side: Text */}
        <div className="text-center lg:text-left max-w-lg">
          <h3 className="text-red-500 font-semibold mb-2">About Us</h3>
          <h1 className="text-3xl lg:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
            We are qualified <br />
            & of experience <br />
            in this field
          </h1>
          <p className="text-gray-600 mb-4 leading-relaxed">
            There are many variations of passages of Lorem Ipsum available, but
            the majority have suffered alteration in some form, by injected
            humour, or randomised words which don’t look even slightly
            believable.
          </p>
          <p className="text-gray-600 mb-8 leading-relaxed">
            The majority have suffered alteration in some form, by injected
            humour, or randomised words which don’t look even slightly
            believable.
          </p>
          <button className="px-6 py-3 bg-red-500 text-white font-semibold rounded-lg shadow-lg hover:bg-red-600 hover:scale-105 transition-transform duration-300">
            Get More Info
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
