import React, { Suspense } from "react";
import coffeeMog from "../../assets/main.png";
import mogText from "../../assets/Craft Holder.png";
import { Link, useLoaderData } from "react-router-dom";
import MostPopular from "../MostPopular/MostPopular";

const Home = () => {

  const mostPopular=useLoaderData()
  return (

    <>
      <div className="container mx-auto flex justify-center gap-100  items-center p-10 my-10 rounded-lg bg-linear-to-r from-[#FFDCAB] to-[#AB6B2E]">
        <div className="flex flex-col gap-5 max-w-md">
          <h2 className="text- max-w-sm text-4xl font-semibold text-[#2F2105]">
            Take a Break from Your Activities and Enjoy Your
            <span className="font-bold text-5xl text-[#693607 ]"> Coffee</span>.
          </h2>
          <p className="max-w-sm text-xl font-bold text-[#000000]">
            With a Glass of Morning Coffee, Enhance your Efficiency and Mood.
          </p>
   <Link to="/product">        <button className="bg-[#693607] border-none rounded-full px-5 w-50 py-3 text-white font-semibold text-[15px] hover:bg-[#4a2505] transition">
            View Products
          </button></Link>
        </div>

        <div className="flex gap-10">
          <div className="relative">
            <img src={coffeeMog} alt="Coffee Mug" className="relative top-10" />
            <img
              src={mogText}
              alt="Craft Holder Text"
              className="absolute top-23 left-1"
            />
          </div>
          <div className="relative">
            <img src={coffeeMog} alt="Coffee Mug" className="relative top-10" />
            <img
              src={mogText}
              alt="Craft Holder Text"
              className="absolute top-23 left-1"
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto">
<h1 className="text-4xl font-bold text-[#000000] gap-10">
  <span className="text-6xl text-[#693607] ">O</span>ur 
  <span className="text-6xl text-[#693607] ml-5">M</span>ost 
  <span className="text-6xl text-[#693607]  ml-5">P</span>opular
</h1>
 
<div className="grid grid-cols-4 gap-5 my-10 ">
  {mostPopular.map((data, index) => (<MostPopular key={index} data={data}/>))}

</div>

      </div>
      
    </>
  );
};

export default Home;
