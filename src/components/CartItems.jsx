import React, { useContext } from 'react'
import { GoTrash } from 'react-icons/go'
import SummarySection from './SummarySection'
import useShop, { ShopContext } from '../ShopContent'

export default function CartItems() {

    const {products, updateProductQuantity,  removeFromCart} = useShop()

  

    

  return (
    <div className='flex flex-col lg:flex-row p-4 lg:p-8 space-y-6 lg:space-y-0 space-x-6 shadow-md '>
        {/* Cart Items Section */}
      <div className="flex-1">
        <h2
        className='text-2xl font-semibold mb-4'>
            {products.length > 0 ? "your cart items" : "Your cart is empty"}
        </h2>

        {
            products.map(product =>(
                <div  className="flex items-start space-x-4 mb-6  p-4 ">
                    <img className='w-24 h-24 object-cover rounded-lg' src={product.thumbnail} alt={product.title} />
                    {/*product info */}
                    <div className="flex flex-col justify-between flex-1 ">
                    <h2 className='text-lg font-semibold'>{product.title}</h2>
                    <div className="text-[13px] text-gray-600 ">{product.description}</div>

                    <div className="flex justify-between items-center mt-4">
                        <div className="flex space-x-2 items-center">
                        <span className='text-xl text-pink-700 font-semibold'>${product.price.toFixed()}</span>

                        <div className="flex items-center space-x-2">
                            <label className='text-sm font-semibold'>Quantity</label>
                            <input 
                            onChange={(event) =>  updateProductQuantity(product, event.target.value)}
                            defaultValue={product.quantity}
                            min={1}
                             className='w-14  p-2 text-center rounded-lg border border-gray-400' type="number" />
                        </div>
                        </div>


                        </div>
                    </div>
                    <button
                    onClick={() => removeFromCart(product)}
                    className='text-red-600 hover:text-red-700 transition-colors duration-200 ease-out '>
                       <GoTrash className='w-4 h-4 ' />
                    </button>
                </div>
            ))
        }
      </div>
        {/* Order Summary Section */}
        <SummarySection />
    </div>
  )
}
