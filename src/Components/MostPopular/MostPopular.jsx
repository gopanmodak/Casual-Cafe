import React from 'react'
import { Link, useNavigate } from 'react-router-dom';

const MostPopular = ({ data }) => {
  const { img, name, id } = data;
  const navigate = useNavigate();

  const handleFavouriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();     
    navigate('/favourite');
  };

  return (
    <div className='flex flex-col justify-center gap-5 items-center border rounded-lg pb-5 shadow-lg hover:shadow-2xl transition duration-75 bg-[#FFF8E7]'>
      
      {/* Link only wraps the top part of the card */}
      <Link to={`/popular/${id}`} className="w-full flex flex-col items-center gap-5">
        <img src={img} alt={name} className='h-60 w-full rounded-lg' />
        <h3 className='text-2xl font-bold text-[#2F2105] text-center'> {name}</h3>
      </Link>

      {/* Button is outside the Link or handled with stopPropagation */}
      <button 
        className='bg-[#693607] border-none rounded-full px-7 py-3 text-white font-semibold text-[15px] hover:bg-[#4a2505] transition mb-4' 
        onClick={handleFavouriteClick}
      > 
        Add To Favourite
      </button>
      
    </div>
  )
}

export default MostPopular;