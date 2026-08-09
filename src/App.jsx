import './App.css'
import MsgBox from './MsgBox'
import Product from './Product'
import LudoBoard from './LudoBoard'
import './LudoBoard.css'

function App() {
  return (
    <>
    {/* <MsgBox name="Tejwant" color="blue"/>
    <MsgBox name="Sahibnoor" color="orange"/> */}

    {/* <div>
      <Product title = "HeloWorld" />
      <Product title = "Good" />
      <Product title = "Bahut" />
      <Product title = "Valley" />
    </div> */}
    <div className="container">
        <LudoBoard />
    </div>
      
    </>
  )
}

export default App
