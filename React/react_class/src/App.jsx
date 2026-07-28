import { useState } from 'react'
import Header from './component/Header.jsx'
import Body from './component/Body.jsx'
import Footer from './component/Footer.jsx'
import './css/App.css'



function App() {
  const title = "ETS"
  const role = "프론트 개발자"
  const count = "3"
  return (
    <div>
      <Header />
      <Body title={title} role={role} count={count}/>
      <Footer />
    </div>
  )
}

export default App