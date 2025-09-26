import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function WomenSection() {
  const [products, setProducts] = useState([]);
  const { section } = useParams();
  console.log(section, "cat");

  useEffect(() => {
    async function Getdata() {
      let res = await fetch("/ProductsData.js");
      let data = await res.json();
      console.log(data);
      

      let filterData = data.filter((prod) => {
        prod.subCategory === section && prod.category === "women";
      });
      console.log(filterData, "heelo");

      setProducts(filterData, "Data");
    }
    Getdata();
  }, [section]);

  return (
    <div>
      <p> Searching for :- {section}</p>

      {products.length > 0 ? (
        products.map((items) => {
          return (

            <Link>
            <ul key={items.id}>
              <li>{items.price}</li>
              <li>{items.name}</li>
            </ul>
            </Link>

          );
        })
      ) : (
        <p>yaha kuch nhi bro </p>
      )}
    </div>
  );
}

export default WomenSection;
