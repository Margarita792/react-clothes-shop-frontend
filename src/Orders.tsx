import React, { useEffect, useState } from "react";
import axios from "axios";
import OrdersCreationForm from "./OrdersCreationForm";

function Orders() {
  const [orders, setOrders] = useState<{ id: number; name: string }[]>([]);

  const getData = async () => {
    const resp3 = await axios.get("http://localhost:3001/orders");
    setOrders(resp3.data);
  };
  useEffect(() => {
    getData();
  }, []);

  return (
    <>
      <OrdersCreationForm getData={getData} />
      <p>Orders</p>
      <div className="table">
        <div className="table-header">
          <p>ID</p>
          <p>Name</p>
          <p>Delete</p>
          <p>Update</p>
        </div>
        <div className="table-body">
          {orders.map((item) => (
            <div className="table-row" key={item.id}>
              <p>{item.id}</p>
              <p>{item.name}</p>
              <button
                onClick={async () => {
                  await axios.delete(
                    `http://localhost:3001/deleteOrders/${item.id}`
                  );
                  getData();
                }}
              >
                ❌
              </button>

              <button
                onClick={async () => {
                  const name = prompt("Order name", item.name);

                  if (!name) return;

                  await axios.put(
                    `http://localhost:3001/updateOrders/${item.id}`,
                    { name }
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

export default Orders;
