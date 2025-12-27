import { useState } from 'react'
import './App.css'

function App() {
 const [board, setBoard] = useState(Array(9).fill(null))
 const [current, setCurrent] = useState('X')
 const [scores, setScores] = useState({ X: 0, O: 0 })
 const [winner, setWinner] = useState(null)

 const winningCombinations = [
   [0, 1, 2],
   [3, 4, 5],
   [6, 7, 8],
   [0, 3, 6],
   [1, 4, 7],
   [2, 5, 8],
   [0, 4, 8],
   [2, 4, 6],
 ]

 const checkWinner = (newBoard) => {
   for (let combination of winningCombinations) {
     const [a, b, c] = combination
     if (
       newBoard[a] &&
       newBoard[a] === newBoard[b] &&
       newBoard[a] === newBoard[c]
     ) {  
       return newBoard[a]
     }
   }
   return null
 }
  const checkTie = (newBoard) => {
    return newBoard.every(cell => cell !== null)
  }

 const handleClick = (index) => {
   if (board[index] || winner) return  

   const newBoard = [...board]
   newBoard[index] = current
   const newWinner = checkWinner(newBoard)
   const isTie = checkTie(newBoard)

   if (newWinner) {
     setScores(prevScores => ({
       ...prevScores,
       [newWinner]: prevScores[newWinner] + 1
     }))
     setWinner(newWinner)
   } else if (isTie) {
     setWinner('Tie')
   } else {
     setCurrent(current === 'X' ? 'O' : 'X')
   }

   setBoard(newBoard)
 }
  // const resetBoard = () => {
  return (
    <div className="app-root">
      <h1>Tic Tac Toe</h1>

      <div className="status">
        {winner ? (
          winner === 'Tie' ? 'Result: Tie' : `Winner: ${winner}`
        ) : (
          `Turn: ${current}`
        )}
      </div>

      <div className="board" style={{display:'grid',gridTemplateColumns:'repeat(3,80px)',gap:8}}>
        {board.map((cell, idx) => (
          <button
            key={idx}
            onClick={() => handleClick(idx)}
            style={{width:80,height:80,fontSize:32}}
          >
            {cell}
          </button>
        ))}
      </div>

      {/* <div style={{marginTop:12}}>
        <button onClick={resetBoard}>Reset Game</button>
      </div> */}

      {/* <div style={{marginTop:12}}>
        <strong>Scores</strong>
        <div>X: {scores.X} — O: {scores.O}</div>
      </div> */}
    </div>
  )
}

export default App
