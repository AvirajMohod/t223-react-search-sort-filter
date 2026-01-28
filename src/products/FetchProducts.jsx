import React from 'react'
import DisplayProduct from './DisplayProduct'
import useFetch from '../customHooks/useFetch'
import FilterProducts from './FilterProducts'

export default function FetchProducts() {
  let {loading:productsLoading,data:productsObject }=useFetch("https://dummyjson.com/products")
  let {loading:categoriesLoading,data:categories}=useFetch("https://dummyjson.com/products/category-list")


  
  return (
    <div className='container mt-5'>
      <div className="row bg-warning text centre p-3 rounded-5">
        <div className="col-4">{categories===null?"Loading":<FilterProducts categoriesArray={categories}/>}</div>
        <div className="col-4">{categories===null?"Loading":<FilterProducts categoriesArray={categories}/>}</div>
        <div className="col-4">{categories===null?"Loading":<FilterProducts categoriesArray={categories}/>}</div>
      </div>
      <div className='mt-4'>
        {productsObject===null?"Loading":<DisplayProduct productsArray={productsObject.products}/>}
      </div>
    </div>
  )
}
