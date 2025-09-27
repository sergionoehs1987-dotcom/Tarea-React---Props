import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Cart from './components/Cart/Cart.jsx'

function App() {
  
  return ( 
    <>
     <Cart title='CLASE DE REACT' description='Primer componente de la clase' price_new='$25.00' productImage='./src/assets/img/product-1.jpg' />
      <Cart title='PRODUCTO 2' description='Segundo componente de la clase' price_new='$30.00' productImage='./src/assets/img/product-2.jpg' />
    </>
     

  )


  }
      
  


export default App
