const signos = [
    { nombre: 'Capricornio', startDay: 22, startMonth: 12, endDay: 19, endMonth: 1 },
    { nombre: 'Acuario', startDay: 20, startMonth: 1, endDay: 18, endMonth: 2 },
    { nombre: 'Piscis', startDay: 19, startMonth: 2, endDay: 20, endMonth: 3 },
    { nombre: 'Aries', startDay: 21, startMonth: 3, endDay: 19, endMonth: 4 },
    { nombre: 'Tauro', startDay: 20, startMonth: 4, endDay: 20, endMonth: 5 },
    { nombre: 'Geminis', startDay: 21, startMonth: 5, endDay: 20, endMonth: 6 },
    { nombre: 'Cancer', startDay: 21, startMonth: 6, endDay: 22, endMonth: 7 },
    { nombre: 'Leo', startDay: 23, startMonth: 7, endDay: 22, endMonth: 8 },
    { nombre: 'Virgo', startDay: 23, startMonth: 8, endDay: 22, endMonth: 9 },
    { nombre: 'Libra', startDay: 23, startMonth: 9, endDay: 22, endMonth: 10 },
    { nombre: 'Escorpio', startDay: 23, startMonth: 10, endDay: 21, endMonth: 11 },
    { nombre: 'Sagitario', startDay: 22, startMonth: 11, endDay: 21, endMonth: 12 },
];

export const data = {
    'Aries': { image: 'aries.png', text: 'Hoy sentirás una energía renovada que te impulsará a tomar la iniciativa en proyectos importantes.' },
    'Tauro': { image: 'tauro.png', text: 'Momento ideal para enfocarte en tus finanzas. Podrías recibir una buena noticia económica.' },
    'Geminis': { image: 'geminis.png', text: 'La comunicación es clave. Expresa tus ideas con claridad, alguien importante te está escuchando.' },
    'Cancer': { image: 'cancer.png', text: 'Tu hogar y familia requerirán tu atención. Busca el equilibrio emocional en tu entorno.' },
    'Leo': { image: 'leo.png', text: 'Tu creatividad está en su punto máximo. No temas brillar y mostrar tu talento al mundo.' },
    'Virgo': { image: 'virgo.png', text: 'Organización y detalle te llevarán al éxito. Concéntrate en terminar esas tareas pendientes.' },
    'Libra': { image: 'libra.png', text: 'Las relaciones personales se fortalecen. Busca la armonía y el consenso en tus interacciones.' },
    'Escorpio': { image: 'escorpio.png', text: 'Es un buen día para la introspección y la transformación personal. Libérate de lo que ya no sirve.' },
    'Sagitario': { image: 'sagitario.png', text: 'Aventura y conocimiento te llaman. Planifica ese viaje o inicia un nuevo curso de estudio.' },
    'Capricornio': { image: 'capricornio.png', text: 'La disciplina te dará frutos. Es momento de establecer metas a largo plazo y trabajar duro.' },
    'Acuario': { image: 'acuario.png', text: 'Ideas innovadoras surgen en tu mente. Conéctate con amigos, la colaboración es tu mejor aliada.' },
    'Piscis': { image: 'piscis.png', text: 'Tu intuición es poderosa. Escucha a tu voz interior para tomar decisiones sentimentales.' }
};

export function getHoroscopo(fechaNacimiento) 
{
    if (!(fechaNacimiento instanceof Date) || isNaN(fechaNacimiento)) 
    {
        return null;
    }

    const dia = fechaNacimiento.getDate();
    const mes = fechaNacimiento.getMonth() + 1;

    for (const signo of signos)
    {
        if ( signo.startMonth < signo.endMonth)
        {
            if (mes === signo.startMonth && dia >= signo.startDay)
            {
                return signo.nombre;
            }
            if ( mes === signo.endMonth && dia <= signo.endDay)
            {
                return signo.nombre;
            }
            if (mes > signo.startMonth && mes < signo.endMonth)
            {
                return signo.nombre;
            }
        }
        else if (signo.startMonth > signo.endMonth)
        {
            if (mes === signo.startMonth && dia >= signo.startDay)
            {
                return signo.nombre;
            }
            if ( mes == signo.endMonth && dia <= signo.endDay)
            {
                return signo.nombre;
            }
        }
    }
    return null;
}