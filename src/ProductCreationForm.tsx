import { useForm, SubmitHandler } from "react-hook-form";
import style from "./ProductCreationForm.module.css";
import axios from "axios";
import { useState } from "react";
type Inputs = {
  name: string;
  price: number;
  category_id: number;
};
interface Props {
  getData: () => void;
}
function ProductCreationForm({ getData }: Props) {
  const [newProduct, setNewProduct] = useState<
    { name: string; price: number; category: string }[]
  >([]);


  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>();
  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    const resp = await axios.post(
      "http://localhost:3001/productCreation",
      data
    );
    getData();
    setNewProduct(resp.data);
  };

  return (
    <>
       <p>Добавление нового товара</p>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input {...register("name", { required: true })} placeholder="name" />
        <input {...register("price", { required: true })} type="number" />

        <select {...register("category_id", { required: true })}>
          <option value="">Категория</option>
          <option value={1}>Jeans</option>
          <option value={2}>Outerwear</option>
          <option value={3}>T-Shirts</option>
          <option value={4}>Dresses</option>
          <option value={5}>Shoes</option>
        </select>

        <button type="submit">➕ Add</button>

      </form>
      {newProduct.map((item, index) => {
        return (
          <div key={index}>
            <p>{item.name}</p>
            <p>{item.price}</p>
            <p>{item.category}</p>
            
          </div>
        );
      })}
    </>
  );
}

export default ProductCreationForm;
