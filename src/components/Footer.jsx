import React from 'react'

const Footer = () => {
  const currentYear = new Date().getFullYear()
  return (
    <div className='py-6 mt-16 border-t border-gray-400'>
    
<div className=" max-w-4xl mx-auto text-center  ">
<p className='text-gray-600 font-light mb-2 '>thanks for visiting this website </p>
<p className='font-bold'>Shopify &copy; {currentYear}</p>
</div>
    </div>
  )
}

export default Footer
