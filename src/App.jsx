import './App.css'
import MsgBox from './MsgBox'
import Product from './Product'
import LudoBoard from './LudoBoard'
import TodoList from './TodoList'

import Lottery from './Lottery'
import { sum } from './helper'

import Form from './Form'

// import './LudoBoard.css'

function App() {

  let winCondition = (ticket) => {
    // return sum(ticket) === 15;
    
    // every num should be equal;
    // return ticket.every((num) => num === ticket[0]); // every num should match with each other;
    
    // 1st dig should be 0
    return ticket[0] === 0;
  }

  return (
    <>
    {/* <div className="container">
      <Lottery n={3} winCondition={ winCondition }/>   n and winning sum 
    </div> */}

      {/* <Ticket ticket={[6,7,8]}/>
      <Ticket ticket={[3,1,7,9,5]}/> */}
      {/* <TicketNum num = {5} />
      <TicketNum num = {4} />
      <TicketNum num = {6} /> */}
      
      <div className='container'>
        <Form />
      </div>
    </>
  )
}

export default App


{/* <MsgBox name="Tejwant" color="blue"/>
    <MsgBox name="Sahibnoor" color="orange"/> 
*/}

    {/* <div>
      <Product title = "HeloWorld" />
      <Product title = "Good" />
      <Product title = "Bahut" />
      <Product title = "Valley" />
    </div> */
  }
