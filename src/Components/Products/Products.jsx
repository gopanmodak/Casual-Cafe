import React from 'react'
import { useLoaderData } from 'react-router-dom'
import ProductsPage from '../../Pages/ProductsPage'

const Products = () => {
  const coffee=useLoaderData()
  return (
    <div className='container mx-auto grid grid-cols-4 gap-5 my-10 '>
            {
              coffee.map((coffeeItem,index)=><ProductsPage key={index} coffeeItem={coffeeItem}/>)
            } 


    </div>
  )
}

export default Products