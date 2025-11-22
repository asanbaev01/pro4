import React from "react";
import "./les1.css";
import { dan } from "./Data";

function Les1({ allData = dan }) {
  return (
    <div className="cupcake-wrapper">
      {allData.map((el) => (
        <div className="cupcake-card" key={el.id}>
          <img className="cupcake-img" src={el.image} alt={el.name} />

          <h2 className="cupcake-title">{el.name}</h2>

          <p className="cupcake-text">{el.description}</p>

          <div className="cupcake-footer">
            <span className="cupcake-price">{el.price} ₽/шт.</span>
            <button className="cupcake-btn">Заказать</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Les1;
