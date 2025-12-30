import React, { useState } from "react";
import axios from "axios";
import { useForm, SubmitHandler } from "react-hook-form";

type Inputs = {
  id: number;
  name: string;
};
interface Props {
  getData: () => void;
}
function OrdersCreationForm({getData}:Props) {
  const [newOrders, setNewOrders] = useState<{ id: number; name: string }[]>(
    []
  );

  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>();
  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    const resp = await axios.post(
      "http://localhost:3001/ordersCreation",
      data
    );
    console.log(resp.data);
    getData();
    setNewOrders(resp.data);
  };
  return(<>
   <p>Добаление заказа</p>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          {...register("name", { required: true })}
          type="text"
          placeholder="name"
        />
        {errors.name && <span>This field is required</span>}

        <input type="submit" />
      </form>
      {newOrders.map((item, index) => {
        return (
          <div key={index}>
            <p>{item.id}</p>
            <p>{item.name}</p>
          </div>
        );
      })}
  </>);
}

export default OrdersCreationForm;
