import React from "react";
import Favourite from "./../Components/Favourite/Favourite";
import { Link } from "react-router-dom";

const ProductsPage = ({ coffeeItem }) => {
  return (
    <div className="card bg-base-100  shadow-sm ">
      <figure>
        <img
          src={coffeeItem.image}
          alt="Shoes"
          className="w-full h-60 rounded-2xl"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{coffeeItem.name}</h2>
        <p className="font-semibold">
          {" "}
          Price:{" "}
          <span className="font-bold text-[#693607] text-xl">
            ${coffeeItem.price}
          </span>
        </p>
        <div className="card-actions justify-end">
          <Link to={`/product/${coffeeItem.id}`}>
            {" "}
            <button className="btn btn-primary">View Details</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
