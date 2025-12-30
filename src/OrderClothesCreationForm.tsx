import React, {  useState } from "react";
import axios from "axios";
import { useForm, SubmitHandler } from "react-hook-form";

type Inputs = {
  id: number;
  orders_id: number;
  clothes_id: number;
};
interface Props {
  getData: () => void;
}
function OrderClothesCreationForm({getData}:Props) {
  const [newOrderClothes, setNewOrderClothes] = useState<
    { id: number; orders_id: number; clothes_id: number;}[]
  >([]);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>();
  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    const resp = await axios.post(
      "http://localhost:3001/orderClothesCreation",
      data
    );
    console.log(resp.data);
    getData();
    setNewOrderClothes(resp.data);
  };

  return (
    <>
      <p>Добаление заказа одежды</p>
      <form onSubmit={handleSubmit(onSubmit)}>

        <input
          {...register("orders_id", { required: true })}
          type="number"
          placeholder="orders_id"
        />
        {errors.orders_id && <span>This field is required</span>}

        <input
          {...register("clothes_id", { required: true })}
          type="number"
          placeholder="clothes_id"
        />
        {errors.clothes_id && <span>This field is required</span>}

        <input type="submit" />
      </form>
      {newOrderClothes.map((item, index) => {
        return (
          <div key={index}>
            <p>{item.id}</p>
            <p>{item.orders_id}</p>
            <p>{item.clothes_id}</p>
          </div>
        );
      })}
    </>
  );
}

export default OrderClothesCreationForm;
