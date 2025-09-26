import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import Adtocart from "./CartCom";

function KidsSeaction() {
  const { seaction } = useParams(); //  useParams se hum categroy change kr rhe hai mtlb ki hum dynmic URL ke ander change kr pa rhe hai T,B,F show URL

  //useParams React Router DOM ka hook hai jo URL ke dynamic parts (params) ko access karne ke liye use hota hai.
  //Isse hume route me pass kiya gaya id ya koi bhi parameter component ke andar mil jata hai. ✅
  const [Products, setProducts] = useState([]);
  console.log(seaction, "cat");
  const dispatch=useDispatch()

  useEffect(() => {
    async function getdata() {
      let res = await fetch("/productsData.json");
      let data = await res.json();

      let filterData = data.filter(
        //👉 filter callback isliye leta hai taaki tu apna rule define kar sake ki kaunse elements rakhne hain aur kaunse hataane hain.
        (prod) => prod.subCategory === seaction && prod.category === "kids"
      );
      console.log(filterData, "data");
      setProducts(filterData);
    }
    getdata();
  }, [seaction]);

  
  return (
    <div>
      <Adtocart/>
      <div>
        {" "}
        Searching for -:{seaction}
        {Products.length > 0 ? (
          Products.map((prod) => {
            return (
              <Link to={`/kids/${seaction} ${prod.id}`}>
                <ul key={prod.id}>
                  <li>{prod.name}</li>
                  <li>
                    {" "}
                    <s>9990/</s> {prod.price}
                  </li>
                  <li>
                    {" "}
                    <button onClick={()=>dispatch(
                      type
                    )}>add to cart</button>
                  </li>
                </ul>
              </Link>
            );
          })
        ) : (
          <p>yaha kuch nhi hai bhai </p>
        )}
      </div>
    </div>
  );
}

export default KidsSeaction;
