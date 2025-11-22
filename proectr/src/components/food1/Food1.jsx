import React from 'react'
import icon from '../../assets/icon.png'
import './food1.css'

function Food1() {
    return (
        <div className='header'>
            <div className="hed3">
                <div className="hed1">
                    <p className='sla'>Сладкий сундук</p>
                </div>
                <div className="hed">
                    <img className='icon' src={icon} alt="" />
                    <p className='sank'>г. Санкт Петербург, <br /> ул. Куйбышева 31</p>
                    <p className='ej'> Ежедневно с 9:00 до 20:00</p>
                    <p className='ejed'>8 (812) 844-95-49 </p>
                </div>
            </div>

        </div>
    )
}

export default Food1
