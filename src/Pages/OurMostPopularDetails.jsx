import React from "react";
import { Link, useLoaderData, useNavigate, useParams  } from "react-router-dom";
 

const OurMostPopularDetails = () => {
  const allData = useLoaderData();
  const { id } = useParams();
  const navigate = useNavigate();
  const singleData = allData.find((data) => data.id == id);

  if (!singleData) {
    return <div>Data not found</div>;   
  }

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 flex justify-center items-center">
      <div className="max-w-4xl w-full bg-[#FFF8E7] rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row border border-amber-100">
        <div className="md:w-1/2 h-80 md:h-auto overflow-hidden">
          <img
            src={singleData.img}
            alt={singleData.name}
            className="w-full h-full object-cover transition duration-500 hover:scale-105"
          />
        </div>

        <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#2F2105] leading-tight">
              {singleData.name}
            </h2>
            <div className="flex items-center bg-white px-3 py-1 rounded-full shadow-sm border border-amber-200">
              <span className="text-amber-500 mr-1">★</span>
              <span className="font-bold text-[#2F2105]">
                {singleData.rating || "4.5"}
              </span>
            </div>
          </div>

          <p className="text-gray-600 text-lg mb-6 leading-relaxed">
            {singleData.info ||
              "Experience the best quality and taste with our most popular selection. Crafted with care just for you."}
          </p>

          <div className="flex items-center justify-between mt-4">
            <div>
              <span className="text-gray-500 block text-sm uppercase tracking-widest font-semibold">
                Price
              </span>
              <span className="text-3xl font-black text-[#693607]">
                ${singleData.price || "15.00"}
              </span>
            </div>

            <button
              onClick={() => navigate(-1)}
              className="bg-[#2F2105] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#4a350a] transition-all transform active:scale-95"
            >
              Back
            </button>
          </div>

        

        <Link to="/favourite">   <button className="mt-8 w-full bg-[#693607] text-white py-4 rounded-2xl font-bold text-xl shadow-lg hover:shadow-[#69360766] hover:bg-[#4a2505] transition-all" >
            Add to Favourite
          </button></Link>
        </div>
      </div>
    </div>
  );
};

export default OurMostPopularDetails;
