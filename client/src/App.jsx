import './App.css'
import Player from './components/Player';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { gameSchema } from './validations/gameSchema';
import { useState } from 'react';

function App() {
 const [gameID, setGameID] = useState(null);
 const [player1ID, setPlayer1ID] = useState(null);
 const [player2ID, setPlayer2ID] = useState(null);

 const player1 = {
  gameID,
  playerID: player1ID,
  isCurrentPlayer: true
 }

 const player2 = {
   gameID,
   playerID: player2ID,
   isCurrentPlayer: false,
 };

   const {
     register,
     handleSubmit,
     formState: { errors },
     getValues,
   } = useForm({
     resolver: zodResolver(gameSchema),
     defaultValues: {
       players: [
         { name: "Player 1", score: 100, isAI: false },
         { name: "Player 2", score: 100, isAI: false },
       ],
       timer: 30,
     },
   });

  const handleCreateNewGame = async () => {
    console.log("errors", errors);
    const data = getValues(); // Get form data manually
    if (data.players[0].name === data.players[1].name) {
      alert("Player names must be different!");
      return;
    }

    // Your API call here
    try {
      const response = await fetch("http://localhost:5000/api/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      if(result.success){
         setGameID(result.data._id);

         // Access playerIDs from result.data
         setPlayer1ID(result.data.playerIDs?.[0]?._id);
         setPlayer2ID(result.data.playerIDs?.[1]?._id);

         console.log("Game created:", result);
         console.log("Player 1 ID:", result.data.playerIDs?.[0]?._id);
         console.log("Player 2 ID:", result.data.playerIDs?.[1]?._id);
      }
      
    } catch (error) {
      console.error("Error creating game:", error);
    }

    console.log("submit new game", data);
    console.log("Player names:", data.players[0].name, data.players[1].name);
  }

  return (
    <>
      <div className="app">
        <header>
          <h1>Shiritori Game </h1>
          <p>Let's play shiritori! Enter a word to start the game.</p>
          <button onClick={handleCreateNewGame}>New Game</button>
        </header>
        <main>
          <div className="game_container">
            <form onSubmit={handleSubmit(handleCreateNewGame)}>
              <Player
                player={player1}
                index={0}
                register={register}
                errors={errors}
              />
              <Player player={player2} index={1} register={register} errors={errors} />
            </form>
          </div>
        </main>
      </div>
    </>
  );
}

export default App
