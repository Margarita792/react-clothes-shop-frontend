import React, { useEffect, useState } from "react";
import { Clothes } from "./ClothesCards";
import style from "./Cart.module.css";
import { useForm } from "react-hook-form";
import axios from "axios";
import { SubmitHandler } from "react-hook-form";

interface Props {
  cart: Clothes[];
  setCart: React.Dispatch<React.SetStateAction<Clothes[]>>;
}
type Inputs = {
  name: string;
};

function Cart({ cart, setCart }: Props) {
  const [sum, setSum] = useState(0);


  useEffect(() => {
    let sumTemp = 0;
    for (let item of cart) {
      sumTemp += item.price * item.quantity;
    }
    setSum(sumTemp);
  }, [cart]);

  const DeleteCard = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>();

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    const resp = await axios.post("http://localhost:3001/order", data);
    console.log(resp.data);
    // getData();

    for (const item of cart) {
  await axios.post("http://localhost:3001/orderClothesCreation", {
    orders_id: item.orders_id,        
    clothes_id: item.id,      
    quantity: item.quantity,  
  });
}
  };

  return (
    <>
      <div className={style.cart}>
        <h2 className={style.title}>Cart</h2>

        {cart.map((item) => (
          <div key={item.id} className={style.item}>
            <div className={style.info}>
              <h3>{item.name}</h3>
              <p>Price: $ {item.price}</p>
              <p>Quantity: {item.quantity}</p>
            </div>
            <p className={style.total}>{item.price * item.quantity}</p>
            <button onClick={() => DeleteCard(item.id)}>Delete</button>
          </div>
        ))}
        <p> Total sum {sum}</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          {...register("name", { required: true })}
          type="string"
          placeholder="name"
        />
        {errors.name && <span>This field is required</span>}

        <input type="submit" />
      </form>
    </>
  );
}

export default Cart;
