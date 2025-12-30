import "./App.css";
import Clothes from "./Clothes";
import Category from "./Category";
import OrderClothes from "./OrderClothes";
import Orders from "./Orders";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import ClothesCards from "./Components/ClothesCards";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/Category" element={<Category/>} />
          <Route path="/Clothes" element={<Clothes/>} />
          <Route path="/OrderClothes" element={<OrderClothes/>} />
          <Route path="/Orders" element={<Orders/>} />
           <Route path="/ClothesCards" element={<ClothesCards/>} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
export default App;
