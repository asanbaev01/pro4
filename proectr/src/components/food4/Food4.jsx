import React from 'react'
import tele from '../../assets/phone 1.png'
import './food4.css'

function Food4() {
    return (
        
        <div className="sec4">
    <div className="cloud-overlay"></div>  
    <div className="cloud-bottom"></div>    
    <div className="teleg">
        <div className="tel">
            <img className='tel2' src={tele} alt="" />
        </div>
        <div className='block2'>
            <button className='nash'>Не нашли то что нужно?</button>
            <h1 className='pri'>Приготовим заказ <br /> любой сложности <br /> по фото или эскизу</h1>
            <p className='zag'>Загрузите фотографию или эскиз капкейков <br /> и мы рассчитаем стоимость за 30 минут</p>
            <button className='zagb'>Загрузить фотографию</button>
        </div>
    </div>
</div>

    )
}

export default Food4
