import { useEffect } from "react";

const Player = ({player, index, register, errors }) => {
    const handleSubmitWord = async ()=>{
        console.log("player", player);
        const formData = {
            ...player,
            word: "hello"
        }

        console.log(' form data', formData);
        
    }

    

    useEffect(() => {
      const allHistories = async () => {
        const data = {
          gameID: player.gameID,
          playerID: player.playerID,
        };
        const res = await fetch("http://localhost:5000/api/games/histories", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        });

        console.log(" get all history", res);
      };
      allHistories();
    }, [player]);

  return (
    <>
      <div className="player1 ">
        <div className="profile">
          <img src="vite.svg" alt="" />
          <input
            type="text"
            id={`player${index}_name`}
            {...register(`players.${index}.name`, {
              required: "Player name is required",
              minLength: {
                value: 2,
                message: "Name must be at least 2 characters",
              },
            })}
            placeholder="Enter Name"
          />
          {errors?.players?.[index]?.name && (
            <p className="error">{errors.players[index].name.message}</p>
          )}
        </div>
        <div className="game_area">
          <div className="game_info">
            <p>Last word: </p>
            <p>Time left: </p>
            <p>Score:</p>
          </div>
          <div className="input_area">
            <input type="text" placeholder="Enter your word" />
            <button type="button" onClick={handleSubmitWord}>Submit</button>
          </div>
          <h3>Word History</h3>
          <div className="history">
            <ul>
              <li>
                <p>pass</p>
                <p>Example1</p>
              </li>
              <li>
                <p>pass</p>
                <p>Example1</p>
              </li>
              <li>
                <p>pass</p>
                <p>Example1</p>
              </li>
              <li>
                <p>pass</p>
                <p>Example1</p>
              </li>
              <li>
                <p>pass</p>
                <p>Example1</p>
              </li>
              <li>
                <p>pass</p>
                <p>Example1</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default Player;