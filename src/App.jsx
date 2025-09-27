import { useState } from 'react'
import './App.css'
import Card_fecha from './components/Card_fecha'
import Card_horoscopo from './components/Card_horoscopo'

const App = () => {
  const [signoZodiacal, setSignoZodiacal] = useState(null);
  const handleSignoChange = (signo) => {
    setSignoZodiacal(signo);
  };

  return (
    <div className="app-container">
      <h1>Revisa tu horoscopo y signo zodiacal</h1>
      <div className='cards-wrapper'>
        <Card_fecha onDateChange={ handleSignoChange } />
        <Card_horoscopo signo={ signoZodiacal } />
      </div>
    </div>
  );
};

export default App