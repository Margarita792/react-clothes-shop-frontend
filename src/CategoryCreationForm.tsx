import { useForm, SubmitHandler } from "react-hook-form";
import axios from "axios";
import { useState } from "react";
type Inputs = {
  id: number;
  category: string;
};
interface Props {
  getData: () => void;
}
function CategoryCreationForm({ getData }: Props) {
  const [newCategory, setNewCategory] = useState<
    { id: number; category: number }[]
  >([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>();
  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    const resp = await axios.post(
      "http://localhost:3001/categoryCreation",
      data
    );
    console.log(resp.data);
    getData();
    setNewCategory(resp.data);
  };
  

  return (
    <>
      <p>Добаление категории</p>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          {...register("category", { required: true })}
          type="text"
          placeholder="category"
        />
        {errors.category && <span>This field is required</span>}

        <input type="submit" />
      </form>
      {newCategory.map((item, index) => {
        return (
          <div key={index}>
            <p>{item.id}</p>
            <p>{item.category}</p>
          </div>
        );
      })}
    </>
  );
}

export default CategoryCreationForm;
