import React from 'react'
import './food5.css'
import wo from '../../assets/woman.png'

function Food5() {
    return (
     <div className="food5-container">
          <div className="lich">  
            <h1 className='vse'>Лично приготовлю <br />и всё красиво упакую <br /> для вашего события</h1>
            <ul className='proc'>
                <li className='prov1'>Проконсультирую по выбору капкейкови <br /> придумаю нестандартную идею</li>
                <li className='prov2'>Приготовлю капкейки для вашего события, <br /> которые обязательно всем понравятся </li>
                <li className='prov3'>Аккуратно и красиво всё упакую, если <br /> вы хотите сделать приятный подарок</li>
            </ul>
            <button className='zada'>Задать вопрос Юлии</button>
          </div>
          <div className="lich2">
            <img className='lodo' src={wo} alt="" />
            <div className="liv">
                            <button className='lia'>Юлия Кондратьева</button>
            <button className='vash'>ваш кондитер</button>
            </div>
          </div>
        </div>

    )
}

export default Food5
