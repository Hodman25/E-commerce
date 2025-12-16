import React, { useEffect, useRef, useState } from 'react'
import productsData from '../assets/ProductsData.json'
import ProductItem from './ProductItem'
import axios from 'axios'
import ProductLoadingSkeleton from './ProductLoadingSkeleton'
import { FcSearch } from 'react-icons/fc'

export default function ProductList() {

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState("")
  const [debouncedSearch, setDebouncedSearch] = useState("")
  
  const [originalProducts, setOriginalProducts ] = useState([])



  const searchRef = useRef(null)

  useEffect(()=>{
    const fetchProducts = async () =>{
     try {
      setLoading(true)
       const { data } = await axios.get("https://dummyjson.com/products?limit=150");
        setLoading(false)
        setProducts(data.products)
        setOriginalProducts(data.products)

      
     } catch (error) {
      console.log(error)

     }
    
    }
    fetchProducts()
  },[])

  useEffect(()=>{
   
    const timerId = setTimeout(()=>{
      setDebouncedSearch(search)
    },500)

    return ()=>{
      clearTimeout(timerId)
    }


  },[search])

  useEffect(()=>{
    if(debouncedSearch){

    
    const fetchProducts = async () =>{
     try {
      setLoading(true)
       const { data } = await axios.get(`https://dummyjson.com/products/search?q=${search}`);
        setLoading(false)
        setProducts(data.products)
      
     } catch (error) {
      console.log(error)

     }
    
    }
    fetchProducts()
  }
  else{
    setProducts(originalProducts)
  }
  },[debouncedSearch])

  useEffect(()=>{

    if(searchRef.current)
      searchRef.current.focus()

  }, [products])

if(loading) return <ProductLoadingSkeleton />


  return (
    <>
    <div className="relative mt-4">
      <input type="text"
      ref={searchRef}
      value={search}
      placeholder='search for products'
      className='w-full pl-8 p-2 rounded-lg border shadow focus:outline-none focus:border-pink-500'
      onChange={(e)=> setSearch(e.target.value)}
      />
      <span className='absolute left-2 top-3 text-2xl'><FcSearch />
</span>
    </div>
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6   mt-10'>
      {products.length > 0 && products.map((product)=>(
        <ProductItem key={product.id} product={product} />
      ))}
     
     
    </div>
      </>
  )
}
