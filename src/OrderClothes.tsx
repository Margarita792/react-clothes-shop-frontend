import React, { useEffect, useState } from "react";
import axios from "axios";
import OrderClothesCreationForm from "./OrderClothesCreationForm";

function OrderClothes() {
  const [orderClothes, setOrderClothes] = useState<
    { id: number; orders_id: number; clothes_id: number }[]
  >([]);

  const getData = async () => {
    const resp4 = await axios.get("http://localhost:3001/orderClothes");
    setOrderClothes(resp4.data);
  };
  useEffect(() => {
    getData();
  }, []);

  return (
    <>
      <OrderClothesCreationForm getData={getData} />
      <p>OrderClothes</p>
      <div className="table table-5">
        <div className="table-header">
          <p>ID</p>
          <p>Orders_id</p>
          <p>Clothes_id</p>
          <p>Delete</p>
          <p>Update</p>
        </div>
        <div className="table-body">
          {orderClothes.map((item, index) => (
            <div className="table-row" key={index}>
              <p>{item.id}</p>
              <p>{item.orders_id}</p>
              <p>{item.clothes_id}</p>
              <button
                onClick={async () => {
                  await axios.delete(
                    `http://localhost:3001/deleteOrderClothes/${item.id}`
                  );
                  getData();
                }}
              >
                ❌
              </button>

              <button
                onClick={async () => {
                  const orders_id = prompt(
                    "Orders ID",
                    item.orders_id.toString()
                  );
                  const clothes_id = prompt(
                    "Clothes ID",
                    item.clothes_id.toString()
                  );

                  if (!orders_id || !clothes_id) return;

                  await axios.put(
                    `http://localhost:3001/updateOrderClothes/${item.id}`,
                    {
                      orders_id: Number(orders_id),
                      clothes_id: Number(clothes_id),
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

export default OrderClothes;
