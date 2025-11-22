
import React from 'react'
import './food7.css'

function Food7() {
  return (
    <div className="order-section">
      <div className="cloud-top"></div> 

      <div className="order-card">

        <h2 className="order-title">Чтобы сделать заказ, укажите ваш телефон</h2>

        <p className="order-subtitle">
          Мы перезвоним в течение 15 минут, чтобы уточнить ваши пожелания
        </p>

        <div className="order-input-block">
          <input
            type="text"
            className="phone-input"
            placeholder="📞  Номер телефона"
          />
          <button className="order-btn">Сделать заказ</button>
        </div>

        <p className="policy-text">
          Нажимая кнопку, вы соглашаетесь с
          <a href="#"> политикой обработки персональных данных</a>
        </p>

      </div>
    </div>
  )
}

export default Food7
