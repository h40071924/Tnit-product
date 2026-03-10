import { useState,useEffect } from "react";
import ProductCard from "./ProductCard";
import "./ProductList.css"

function ProductList(){
    const[products,setProducts] = useState([])

    useEffect(()=>{

    const fetchProducts = async () =>{
        const response = await fetch("https://fakestoreapi.com/products")
        const data = await response.json()
        setProducts(data)
    }

    fetchProducts()

  },[])
  return(
    <div className="grid">
        {products.map((product)=>{
           return( <ProductCard key={product.id} product={product}/>
       ) })}
    </div>
  )
}
export default ProductList;