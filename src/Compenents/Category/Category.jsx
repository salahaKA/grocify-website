import React from "react";
import Heading from "../Heading/Heading";
import FruitsVegCat from "../../assets/fruits-and-veggies.png";
import SeaFoodCat from "../../assets/meat-and-seafood.png";
import DairyCat from "../../assets/dairy-and-eggs.png";
import Button from "../Button/Button";

const category = [
  {
    id: 1,
    title: "Fruits & Veggies",
    description: "Fresh and delicious fruits and vegetables sourced locally.",
    img: FruitsVegCat,
  },
  {
    id: 2,
    title: "Meat & Seafood",
    description: "High-quality meat and seafood for your culinary needs.",
    img: SeaFoodCat,
  },
  {
    id: 3,
    title: "Dairy & Eggs",
    description: "Fresh dairy products and eggs from trusted farms.",
    img: DairyCat,
  },
];

const Category = () => {
  const renderCards = category.map((cards) => {
    return (
      <div
        key={cards.id}
        className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col w-full"
      >
        {/* Image */}
        <div className="bg-orange-100 w-full min-h-[200px] relative flex items-end justify-center">
          <img src={cards.img} alt={cards.title} className="max-h-[180px]" />
        </div>

        {/* Text */}
        <div className="bg-zinc-100 p-6 flex-1 flex flex-col">
          <h3 className="text-zinc-800 text-2xl font-bold">{cards.title}</h3>
          <p className="text-zinc-600 mt-3 mb-6 text-sm flex-1">
            {cards.description}
          </p>
          <Button content="SHOW ALL" />
        </div>
      </div>
    );
  });

  return (
    <div>
      <section>
        <div className="max-w-[1400px] mx-auto px-6 py-20">
          <Heading highlight="Shop" heading="by Category" />

          {/* Responsive Category Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 md:mt-15 mt-10">
            {renderCards}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Category;
