import React from "react";
import { Link, useLoaderData, useParams } from "react-router-dom";

const ProductDetailsPages = () => {
  const { id } = useParams();
  const allData = useLoaderData();
  const productDetails = allData.find((pd) => pd.id == id);

  const {
    name,
    price,
    image,
    category,
    ingredients,
    nutrition_info,
    origin,
    type,
    description,
    making_process,
    rating,
    popularity,
  } = productDetails;
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div className="relative rounded-3xl overflow-hidden shadow-lg">
          <img src={image} alt={name} className="w-full h-105 object-cover" />
          <span className="absolute top-4 left-4 badge badge-warning font-semibold">
            {category}
          </span>
        </div>

        <div>
          <h1 className="text-4xl font-bold text-[#4b2e19]">{name}</h1>
          <p className="mt-2 text-gray-600">{description}</p>

          <div className="flex flex-wrap gap-4 mt-4">
            <span className="badge badge-outline">Origin: {origin}</span>
            <span className="badge badge-outline">Type: {type}</span>
            <span className="badge badge-outline">⭐ {rating} / 5</span>
            <span className="badge badge-outline">
              🔥 Popularity: {popularity}%
            </span>
          </div>

          <p className="text-3xl font-bold text-[#693607] mt-6">
            ${price.toFixed(2)}
          </p>

          <div className="mt-6">
            <h3 className="font-semibold mb-2">Ingredients</h3>
            <div className="flex gap-2 flex-wrap">
              {ingredients.map((item, i) => (
                <span key={i} className="badge badge-secondary badge-outline">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-4 gap-3">
            {Object.entries(nutrition_info).map(([key, value]) => (
              <div
                key={key}
                className="rounded-xl bg-base-200 p-3 text-center shadow-sm"
              >
                <p className="text-sm capitalize text-gray-500">{key}</p>
                <p className="font-bold">{value}</p>
              </div>
            ))}
          </div>

          <Link to="/favourite">
            {" "}
            <button className="btn btn-primary mt-8 rounded-full px-10">
              Add to Favourite ☕
            </button>
          </Link>
        </div>
      </div>

      <div className="mt-14 bg-base-200 p-8 rounded-3xl shadow">
        <h2 className="text-2xl font-bold mb-4 text-[#4b2e19]">
          Making Process
        </h2>
        <p className="leading-relaxed text-gray-700">{making_process}</p>
      </div>
    </div>
  );
};

export default ProductDetailsPages;
