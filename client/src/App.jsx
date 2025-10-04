import { useState } from 'react'
import './App.css'

function App() {

  return (
    <>
      <div className="app">
        <header>
          <h1>Shiritori Game </h1>
          <p>Let's play shiritori! Enter a word to start the game.</p>
          <button>New Game</button>
        </header>
        <main>
          <div className="game_container">
            <div className="player1 ">
              <div className="profile">
                <img src="vite.svg" alt="" />
                <h2>Player 1</h2>
              </div>
              <div className="game_area">
                <div className="game_info">
                  <p>Last word: </p>
                  <p>Time left: </p>
                  <p>Score:</p>
                </div>
                <div className="input_area">
                  <input type="text" placeholder="Enter your word" />
                  <button>Submit</button>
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
            <div className="player1">
              <div className="profile">
                <img src="vite.svg" alt="" />
                <h2>Player 1</h2>
              </div>
              <div className="game_area active">
                <div className="game_info">
                  <p>Last word: </p>
                  <p>Time left: </p>
                  <p>Score:</p>
                </div>
                <div className="input_area">
                  <input type="text" placeholder="Enter your word" />
                  <button>Submit</button>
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
          </div>
        </main>
      </div>
    </>
  );
}

export default App
