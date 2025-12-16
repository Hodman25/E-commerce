import React from 'react'
import useShop from '../ShopContent'

const SummarySection = () => {

  const {total } = useShop()

  return (
    <div className='lg:w-1/3'>
      <div className="border p-4 rounded-lg shadow-md">
        <h2 className='text-2xl font-semibold mb-4 '>Choose payment Method</h2>
        <div className="space-y-4">
        <label className='flex items-center space-x-2'>
            <input name='payment' type="radio" className='text-purple-700' />
            <span>Card payment</span>

        </label>
        <label className='flex items-center space-x-2'>
            <input name='payment' type="radio" className='text-purple-700' />
            <span>Cash on delevery</span>

        </label>
        </div>

        <div className="mt-6 border-t pt-4">
        <div className="flex justify-between items-center mb-4 ">
            <span className='text-gray-600 text-lg font-semibold'>SubTotal</span>
            <span className='text-lg font-semibold text-purple-700'>${total}</span>
        </div>

        <div className="flex justify-between items-center mb-4 ">
            <span className='text-gray-600 text-2xl font-semibold'>SubTotal</span>
            <span className='text-2xl font-semibold text-purple-700'>${total}</span>
        </div>

        <div className="mt-6">
        <button className='bg-purple-600  text-white px-6 py-2 rounded-lg hover:bg-purple-700 shadow-md transition-colors duration-200 ease-in-out'>
            processed to checkout
        </button>
        </div>
        </div>
      </div>
    </div>
  )
}

export default SummarySection
