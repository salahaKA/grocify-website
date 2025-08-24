import React, { useState } from "react";
import Heading from "../Heading/Heading";
// import ProductList from "../ProductList/ProductList";


const Products = () => {
  const categoeries = ["All", "Vegetables", "Fruits", "Dairy", "SeaFood"];

  const [activeTab, setActiveTab] = useState("All");


  return (
    <div>
      <section>
        <div className="max-w-[1400px] mx-auto px-10 py-20">
          <Heading highlight="Our" heading="Products" />
          <div className="flex gap-3 justify-center mt-10">
            {categoeries.map((category) => {
              return <button key={category} className={` px-5 py-2 text-lg rounded-lg cursor-pointer ${activeTab == category? 'bg-orange-500 bg-gradient-to-b from-orange-400 to-orange-500 text-white': 'bg-zinc-100'}`}
              onClick={()=>setActiveTab(category)}>{category}</button>;
            })}
          </div>

        </div>
      </section>
    </div>
  );
};

export default Products;
