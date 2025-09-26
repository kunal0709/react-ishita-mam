import React, { useContext, useEffect } from "react";
import { useParams } from "react-router-dom";

function Products() {
  const CreateContext = useContext();
  const { section, id } = useParams();
  const { productslist } = useContext();
  console.log(productslist);
  let [product,setProduct]=usestate()
  
   useEffect(()=>{
    const filterDeta= productslist.filter((prod)=>{
      return   prod.subCategory==section&& category=="kids"&& prod.id ==id
    })
    console.log(filterDeta,"heloo");

    setProduct(filterDeta)
       },[id])
       
  return (
    <div>
      



      <h1>{
          product.id
        }
         {
          product.name
         }
        </h1>
    </div>
  );
}

export default Products;
