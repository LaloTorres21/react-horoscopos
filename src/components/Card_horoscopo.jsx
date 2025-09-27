import React from 'react';
import './Card_horoscopo.css';
import { data } from '../horoscopos'

const signImages = {
  'aries.png': new URL('/src/assets/aries.png', import.meta.url).href,
  'tauro.png': new URL('/src/assets/tauro.png', import.meta.url).href,
  'geminis.png': new URL('/src/assets/geminis.png', import.meta.url).href,
  'cancer.png': new URL('/src/assets/cancer.png', import.meta.url).href,
  'leo.png': new URL('/src/assets/leo.png', import.meta.url).href,
  'virgo.png': new URL('/src/assets/virgo.png', import.meta.url).href,
  'libra.png': new URL('/src/assets/libra.png', import.meta.url).href,
  'escorpio.png': new URL('/src/assets/escorpio.png', import.meta.url).href,
  'sagitario.png': new URL('/src/assets/sagitario.png', import.meta.url).href,
  'capricornio.png': new URL('/src/assets/capricornio.png', import.meta.url).href,
  'acuario.png': new URL('/src/assets/acuario.png', import.meta.url).href,
  'piscis.png': new URL('/src/assets/piscis.png', import.meta.url).href,
};

const Card_horoscopo = ({ signo }) => {
    if (!signo)
    {
        return (
            <div className='card-horoscopo cosmic-card initial'>
                <p>Aún no haz ingresado tu fecha de nacimiento</p>
                <p>Esperando la fecha...</p>
            </div>
        );
    }
    const dataSignos = data[signo];

    if (!dataSignos)
    {
        return (
            <div className='card-horoscopo cosmic-card error'>
                <h3>¡Error!</h3>
                <p>No se encontraron datos del signo zodiacal</p>
            </div>
        )
    }

    const imageUrl = signImages[dataSignos.image];
    return (
        <div className='card-horoscopo cosmic-card result'>
            <h3>Tu signo es: { signo }</h3>
            <div className='horoscopo-content'>
                <img src={ imageUrl } alt={`Simbolo de ${signo}`} className='horoscopo-image'/>
                <p className='horoscopo-text'>
                    **Horoscopo de hoy:**
                    <br />
                    { dataSignos.text }
                </p>
            </div>
        </div>
    );
};

export default Card_horoscopo;