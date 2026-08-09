import { useState } from 'react'
import './LudoBoard.css'

export default function LudoBoard(){
    // create obj for all clrs
    let [moves, setMoves] = useState({ blue:0, pink:0, green:0, orange:0 })

    let updatePink = () => {
        setMoves((prev) => {
            console.log(`pink moves: ${prev.pink+1}`);
            return { ...prev, pink: prev.pink+1}; // prev array copy and change val of pink
        })
    }

    let updateBlue = () => {
        setMoves((prev) => {
            console.log(`blue moves: ${prev.blue+1}`);
            return { ...prev, blue: prev.blue+1};
        })
    }

    let updateGreen = () => {
        setMoves((prev) => {
            console.log(`green moves: ${prev.green+1}`);
            return {...prev, green: prev.green+1};
        })
    }

    let updateOrange = ()=> { 
        setMoves((prev) => {
            console.log(`orange moves: ${prev.orange+1}`)
            return {...prev, orange: prev.orange+1};
        })
    }


    return (
        <div className="board">
            <div className="head">
                <p>Game Begins!</p>
            </div>
            
            <div className="moves">
                <div className="move">
                    <p className='pinkClr'>Pink Moves = {moves.pink} </p>
                    <button className='btn pink' onClick={ updatePink }>+1</button>
                </div>
                    
                <div className="move">
                    <p className='blueClr'>Blue Moves = {moves.blue}</p>
                    <button className='btn blue' onClick={ updateBlue }>+1</button>
                </div>
                
                <div className="move">
                    <p className='greenClr'>Green Moves = {moves.green}</p>
                    <button className='btn green' onClick={updateGreen}>+1</button>
                </div>
                
                <div className="move">
                    <p className='orangeClr'>Orange Moves = {moves.orange}</p>
                    <button className='btn orange' onClick={updateOrange}>+1</button>
                </div>
                 
            </div>
        </div>
    )
}