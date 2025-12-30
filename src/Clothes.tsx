import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCreationForm from "./ProductCreationForm";

function Clothes() {
  const [clothes, setClothes] = useState<
    {
      id: number;
      name: string;
      price: number;
      category_id: number;
      category: string;
    }[]
  >([]);

  const getData = async () => {
    const resp2 = await axios.get("http://localhost:3001/clothes");
    setClothes(resp2.data);
  };
  useEffect(() => {
    getData();
  }, []);

  return (
    <>
      <ProductCreationForm getData={getData} />
      <p>Clothes</p>
      <div className="table table-6">
        <div className="table-header">
          <p>ID</p>
          <p>Name</p>
          <p>Price</p>
          <p>Category ID</p>
          <p>Delete</p>
          <p>Update</p>
        </div>
        <div className="table-body">
          {clothes.map((item) => (
            <div className="table-row" key={item.id}>
              <p>{item.id}</p>
              <p>{item.name}</p>
              <p>{item.price}</p>
              <p>{item.category_id}</p>

              <button
                onClick={async () => {
                  await axios.delete(
                    `http://localhost:3001/deleteClothes/${item.id}`
                  );
                  getData();
                }}
              >
                ❌
              </button>

              <button
                onClick={async () => {
                  const name = prompt("Name", item.name);
                  const price = prompt("Price", item.price.toString());
                  const category_id = prompt(
                    "Category ID",
                    item.category_id.toString()
                  );

                  if (!name || !price || !category_id) return;

                  await axios.put(
                    `http://localhost:3001/updateClothes/${item.id}`,
                    {
                      name,
                      price: Number(price),
                      category_id: Number(category_id),
                    }
                  );

                  getData();
                }}
              >
                ✏️
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Clothes;
