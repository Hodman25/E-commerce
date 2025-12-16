import React from 'react'
import { Link } from 'react-router-dom'

const ProductItem = ({product}) => {
  return (
    <div>
        <Link to={`/product-details/${product.id}`} className="border border-lg shadow-lg hover:shadow-md overflow-hidden transition-shadow-md duration-200 ease-in   ">
        <img className='w-full h-48 object-cover ' src={product.thumbnail} alt={product.name} />

        <div className="l">
            <h2 className='text-xl font-bold mb-2'>{product.name}</h2>
            <p className='text-gray-600 mb-4 truncate'>{product.description}</p>

            <div className="flex justify-between items-center px-5 ">
                <span className='text-blue-600 font-semibold '>${product.price.toFixed()}</span>
                <div className="text-sm text-gray-600 ">
                    {product.stock > 0 ? `${product.stock} in stock` :  <span className='text-red-600'>Out of stock</span> }
                </div>
            </div>
            
            <div className="mt-4">
                <span className='text-yellow-400 text-xl'>{'★'.repeat(Math.round(product.rating))}</span>
                <span className='text-gray-400 text-xl'>{'★'.repeat(Math.round(5- product.rating))}</span>
            </div>
        </div>

       </Link>
    </div>
  )
}

export default ProductItem
