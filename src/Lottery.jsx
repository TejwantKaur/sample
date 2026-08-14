import Ticket from "./Ticket"
import { genTicket, sum } from './helper'
import Button from "./Button"


// logical component
import { useState } from "react"

export default function Lottery({ n = 3, winCondition }){ // size of ticket = n, default values
    let [ticket, setTicket] = useState(genTicket(n))
    let isWinning = winCondition(ticket)

    let buyTicket = () => {
        setTicket(genTicket(n));
    };

    return (
        <div className=""> 
            <h2> Lottery Game! </h2>
            <Ticket ticket={ ticket }/> {/* state vla ticket array */}
            <Button action={ buyTicket }/>
            {/* <button onClick={ buyTicket }>Buy New Ticket</button> */}
            <h3>{isWinning && "Congratulations, you won"}</h3>
        </div>
    )
}












