import React from "react";

const Heading = (props) => {
  return (
    <div className="max-w-4xl mx-auto text-center">
      <h2 className="md:text-5xl text-[2.5rem] font-bold">
        <span className="text-orange-500">{props.highlight}</span>{" "}{props.heading}
      </h2>
      <div className="w-24 h-1 bg-orange-300 mt-6 mx-auto"></div>
    </div>
  );
};

export default Heading;
