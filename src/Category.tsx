import React, { useEffect, useState } from "react";
import axios from "axios";
import CategoryCreationForm from "./CategoryCreationForm";

function Category() {
  const [category, setCategory] = useState<{ id: number; category: string }[]>(
    []
  );

  const getData = async () => {
    const resp = await axios.get("http://localhost:3001/categories");
    setCategory(resp.data);
  };
  useEffect(() => {
    getData();
  }, []);

  return (
    <>
      <CategoryCreationForm getData={getData} />
      <p>Category</p>
      <div className="table table-4">
        <div className="table-header">
          <p>ID</p>
          <p>Category</p>
          <p>Delete</p>
          <p>Update</p>
        </div>
        <div className="table-body">
          {category.map((item) => (
            <div className="table-row" key={item.id}>
              <p>{item.id}</p>
              <p>{item.category}</p>
              <button
                onClick={async () => {
                  await axios.delete(
                    `http://localhost:3001/deleteCategory/${item.id}`
                  );
                  getData();
                }}
              >
                ❌
              </button>

              <button
                onClick={async () => {
                  const category = prompt("Category", item.category);

                  if (!category) return;

                  await axios.put(
                    `http://localhost:3001/updateCategory/${item.id}`,
                    { category }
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

export default Category;
