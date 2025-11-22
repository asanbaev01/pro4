import React from "react";
import "./food.css";

import img1 from "../../assets/photo.png";
import img2 from "../../assets/gul2.png";
import img3 from "../../assets/photo (2).png";
import img4 from "../../assets/photo (3).png";
import img5 from "../../assets/photo (4).png";
import img6 from "../../assets/photo (5).png";
import img7 from "../../assets/photo (6).png";
import img8 from "../../assets/photo (7).png";
import img9 from "../../assets/photo (8).png";

function Food() {
  const images = [img1, img2, img3, img4, img5, img6, img7, img8, img9];

  return (
    <div className="food-container">
      <h1 className="title">Сделали более 3.000 заказов за 2 года</h1>
      <p className="subtitle">
        Посмотрите фото реальных заказов из нашего instagram
      </p>

      <div className="grid">
        {images.map((src, index) => (
          <div key={index} className="grid-item">
            <img src={src} alt="cupcake" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Food;
