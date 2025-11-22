import React from 'react'
import './food6.css'
import dv from '../../assets/surotd.png'

function Food6() {
  return (
    <div className="reviews-section">
         <div className="cloud-overlay"></div> 
      <h2 className="title">Почитайте отзывы довольных клиентов</h2>

      <div className="review-card">

        <div className="review-left">
          <div className="quote-icon">“</div>

          <h3 className="review-header">
            «Результат дико порадовал, друзья были в восторге»
          </h3>

          <p className="review-text">
            «Заказала капкейк, как подарок на новый год. Делать заказ было легко и приятно,
            ну а результат дико порадовал, друзья были в восторге. И оформление, и вкус
            капкейков были просто замечательные. Обязательно буду заказывать еще! Уже строю планы,
            чтобы попробовать все начинки. Они восхитительные! Даже кушать было жалко, такая красота!»
          </p>

          <a href="#" className="read-more">Читать отзыв полностью →</a>
        </div>

        <div className="review-right">
          <img src={dv} alt="Client" className="review-image"
          />

          <h4 className="client-name">Ирина Ларионова</h4>
          <p className="client-city">Санкт-Петербург</p>
        </div>

      </div>

      <div className="slider-buttons">
        <button className="slider-btn">‹</button>
        <button className="slider-btn">›</button>
      </div>
    </div>
  )
}

export default Food6
