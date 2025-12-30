import axios from "axios";
import React, { useEffect, useState } from "react";
import style from "./ClothesCards.module.css";
import Cart from "./Cart";
export interface Clothes {
  id: number;
  name: string;
  price: number;
  category_id: number;
  orders_id: number;
  category: string;
  quantity: number;
}
function ClothesCards() {
  const [clothes, setClothes] = useState<Clothes[]>([]);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState<number[]>([]);
  const perPage = 4;
  const [cart, setCart] = useState<Clothes[]>([]);

  const getData = async () => {
    const resp2 = await axios.get(`http://localhost:3001/clothes/${page}`);
    console.log(resp2.data);
    setClothes(resp2.data.data);
    const pages = [];
    for (let i = 1; i <= Math.ceil(resp2.data.total / perPage); i++) {
      pages.push(i);
    }
    setTotalPages(pages);
  };

  const addToCart = (product: Clothes) => {
    setCart((prev) => {
      const index = prev.findIndex((item) => item.id === product.id);

      if (index === -1) {
        return [...prev, { ...product, quantity: 1 }];
      }

      return prev.map((item, i) =>
        i === index ? { ...item, quantity: item.quantity + 1 } : item
      );
    });
  };
  useEffect(() => {
    getData();
  }, [page]);
  return (
    <>
      <div className={style.wrap}>
        <h1 className={style.title}>Clothes</h1>
        {clothes.map((item) => {
          return (
            <div key={item.id} className={style.inner}>
              <h2>{item.name}</h2>
              <p className={style.price}>$ {item.price}</p>
              <button className={style.btn} onClick={() => addToCart(item)}>
                +
              </button>
            </div>
          );
        })}
      </div>
      <div className={style.pagination}>
        {totalPages.map((item) => (
          <button  className={style.pageBtn} onClick={() => setPage(item)}>{item}</button>
        ))}
      </div>
      <Cart cart={cart} setCart={setCart}/>
    </>
  );
}
export default ClothesCards;
