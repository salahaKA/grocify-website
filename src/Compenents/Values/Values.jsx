import React from "react";
import Heading from "../Heading/Heading";
import { FaHeart, FaLeaf, FaShieldAlt } from "react-icons/fa";
import { TbSeedingFilled } from "react-icons/tb";

import ValuesImg from "../../assets/basket-full-vegetables.png";

const values = [
  {
    id: 1,
    title: "Freshness",
    para: "We prioritize delivering the freshest produce to our customers, ensuring quality and taste in every bite.",
    icon: <FaLeaf className="text-4xl text-orange-500" />,
  },
  {
    id: 2,
    title: "Trust",
    para: "We build trust with our customers through transparent sourcing and reliable service.",
    icon: <FaHeart className="text-4xl text-orange-500" />,
  },
  {
    id: 3,
    title: "Quality",
    para: "Our commitment to quality means we carefully select and handle our products to meet the highest standards.",
    icon: <FaShieldAlt className="text-4xl text-orange-500" />,
  },
  {
    id: 4,
    title: "100% Organic",
    para: "All our products are certified organic, ensuring they are free from harmful chemicals and pesticides.",
    icon: <TbSeedingFilled className="text-4xl text-orange-500" />,
  },
];

const Values = () => {
  const leftValues = values.slice(0,2).map((item) => {
    return (
      <div key={item.id} className="flex gap-x-6">
        <div>
          <span>{item.icon}</span>
        </div>
        <div>
          <h4>{item.title}</h4>
          <p>{item.para}</p>
        </div>
      </div>
    );
  });

  const rightValues = values.slice(2).map((item) => {
    return (
      <div key={item.id} className="flex gap-x-6">
        <div>
          <span>{item.icon}</span>
        </div>
        <div>
          <h4>{item.title}</h4>
          <p>{item.para}</p>
        </div>
      </div>
    );
  });
  return (
    <div>
      <section>
        <div className="max-w-[1400px] mx-auto px-10 py-20">
          <Heading highlight="Our" heading="Values" />
          <div className="flex">
            <div>
                {leftValues}
            </div>
            <div className="flex justify-center items-center">
              <img src={ValuesImg}
              alt="Our Values"
    className="w-[280px] sm:w-[350px] lg:w-[420px] object-contain mx-auto"></img>
            </div>
            <div>{rightValues}</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Values;
