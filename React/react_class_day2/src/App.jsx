import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [number,setNumber]= useState(0);
    const sub1 = () => {
    setNumber(number -1);
    console.log('state 변수:', number);
  };
  const sub10 = () => {
    setNumber(number -10);
    console.log('state 변수:', number);
  };
    const sub100 = () => {
    setNumber(number -100);
    console.log('state 변수:', number);
  };
  const plus1 = () => {
    setNumber(number +1);
    console.log('state 변수:', number);
  };
  const plus10 = () => {
    setNumber(number +10);
    console.log('state 변수:', number);
  };
    const plus100 = () => {
    setNumber(number +100);
    console.log('state 변수:', number);
  };

  return (
    <>
    <div>
        <div className='icon'>
          <p id='count_font'>현재 카운트</p>
          <h1 id='num'>{number}</h1>
        </div>
        <div id='button'>
          <button className='buttons' onClick={sub100}>-100</button>
          <button className='buttons' onClick={sub10}>-10</button>
          <button className='buttons' onClick={sub1}>-1</button>
          <button className='buttons' onClick={plus1}>+1</button>
          <button className='buttons' onClick={plus10}>+10</button>
          <button className='buttons' onClick={plus100}>+100</button>
        </div>
      </div>
    </>
  )
}

export default App
