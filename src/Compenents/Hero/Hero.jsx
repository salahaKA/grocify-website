import React from "react";
import Grocery from "../../assets/grocery.png";
import Button from "../Button/Button";

const Hero = () => {
  return (
    <div className="pt-[12vh] md:pt-[14vh]">
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center md:items-start gap-12 pt-24 md:pt-32">
          {/* Left Content */}
          <div className="flex-1 text-center md:text-left">
            <span className="bg-orange-100 text-orange-500 text-sm sm:text-base md:text-lg px-4 sm:px-5 py-2 rounded-full">
              Export Best Quality...
            </span>

            <h1 className="mt-4 font-bold text-4xl md:text-5xl md:text-6xl lg:text-7xl leading-tight">
              Easy Organic <span className="text-orange-500">Fruits</span> &{" "}
              <span className="text-orange-500">Veg</span>
              <br className="hidden sm:block" /> In your City
            </h1>

            <p className="text-zinc-600 text-base sm:text-lg text-md max-w-[530px] mt-5 mb-10 mx-auto md:mx-0">
              Bread for a high content hsgjgkjdfhgk fgjsghjskghkf
              fjdghjkfhskdjhk kjfdhfsjdhks jhkjfdshkkf.
            </p>

            <Button content="SHOPE NOW" />
          </div>

          {/* Right Content (Image) */}
          <div className="flex-1 flex justify-center md:justify-end">
            <img
              src={Grocery}
              alt="Hero Image"
              className="w-[70%] sm:w-[60%] md:w-full max-w-md md:max-w-lg h-auto object-contain"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
