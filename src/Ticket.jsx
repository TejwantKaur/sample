import TicketNum from "./TicketNum"
import './Ticket.css'
// presentational components

export default function Ticket({ ticket }){       // ticket array aarea ehh
    return (
        <div className="tick-box"> 
            <p>Ticket</p>
            { ticket.map((num, idx) => (  
                <TicketNum num={num} key={idx}/>   // all ticket nums: 1, 2, 3; ik ik ker ke aarea;
            )) }
        </div>
    )
}











