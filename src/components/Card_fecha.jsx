import React, { useState } from 'react';
import './Card_fecha.css';
import { getHoroscopo } from '../horoscopos';

const Card_fecha = ({ onDateChange }) => {
    const [fechaNacimiento, setFechaNacimiento] = useState('');

    const handleFechaChange = (event) => {
        const dateValue = event.target.value;
        setFechaNacimiento(dateValue);

        if (!dateValue)
        {
            onDateChange(null);
            return;
        }

        const [anio, mes, dia] = dateValue.split('-').map(Number);
        const dob = new Date(anio, mes - 1, dia);
        const signo = getHoroscopo(dob);
        onDateChange(signo);
    };
    
    return (
        <div className="card-fecha cosmic-card">
            <h2>
                Descubre tu horoscopo
            </h2>
            <label htmlFor="birthdate-input">
                Introduce tu fecha de nacimiento
            </label>
            <input id='birthdate-input' type='date' value={ fechaNacimiento } onChange={ handleFechaChange } max={ new Date().toISOString().split('T')[0]}/>
            <p className='card-fecha-info'>
                Ingresa el dia y mes para conocer tu signo zodiacal
            </p>
        </div>
    );
};

export default Card_fecha;