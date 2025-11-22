import React from 'react'
import './food2.css'

function Food2() {
  return (
    <div className="banner">

      <img className="banner-img" src="/img/bg2.jpg" alt="" />

      <div className="section">
        <button className='vcus'>вкуснейшие</button>

        <h1 className='piro'>
          Пирожные и капкейки <br />
          от 150 ₽/шт. с доставкой <br />
          по Санкт Петербургу
        </h1>

        <p className='pri'>
          Приготовим за 3 часа в день заказа. <br />
          Доставка на авто в холодильнике.
        </p>

        <div className="row">
          <button className="pere">Перейти в каталог</button>
          <p className="toguz">9 различных <br /> видов на выбор</p>
        </div>
      </div>

    </div>
  )
}

export default Food2
