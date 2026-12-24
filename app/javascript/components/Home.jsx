import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";



export default function Home() {
  const [ characters, setCharacters ] = useState([])
  const [ foundCharacters, setFoundCharacters ] = useState([])
  const [ error, setError ] = useState("")
  const [ targeted, setTargeted ] = useState(null)
  const [ foundMessage, setFoundMessage ] = useState("")

  const [seconds, setSeconds] = useState(0);
  const [gameFinished, setGameFinished] = useState(false);
  const [ highscores, setHighscores ] = useState([])
  const [ name, setName ] = useState("")
  const [ scoreSubmitted, setScoreSubmitted ] = useState(false)

  
  useEffect(() => {
    if (gameFinished) return;

    const interval = setInterval(() => {
      setSeconds(prevSeconds => prevSeconds + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [gameFinished]);

  useEffect(() => {
    fetch("characters/index")
    .then((res) => {
      if(res.ok){
      return res.json()
    }
      throw new Error("Network response was not ok.");
    })
    .then((res) => setCharacters(res))
    .catch((err) => setError(err))
  }, [])

    useEffect(() => {
    fetch("scores/index")
    .then((res) => {
      if(res.ok){
      return res.json()
    }
      throw new Error("Network response was not ok.");
    })
    .then((res) => setHighscores(res))
    .catch((err) => setError(err))
  }, [])

  const between = (value, min, max) => {
    return value >= min && value <= max
  }

  const handleMessage = (name) => {
    setFoundMessage(`Congrats! You found ${name}!`)

    setTimeout(() => {
      setFoundMessage("")},
      5000
    )
  }
  const handleClick = (e) => {

  const rect = e.target.getBoundingClientRect();

  const x = (e.clientX - rect.left) / rect.width * 100
  const y = (e.clientY - rect.top) / rect.height * 100
  setTargeted({x: x, y: y})
  
  }

  const handleComparison = (character) => {
    if(between(targeted.x, character.xStart, character.xEnd) && between(targeted.y, character.yStart, character.yEnd) ) {
        if(!foundCharacters.includes(character)){
          setFoundCharacters((prevCharacters) => [...prevCharacters, character])
          handleMessage(character.name)
          if(characters.length === foundCharacters.length + 1) {
            setGameFinished(true)
          }
      }
  }
  setTargeted(null)
}

  const onChange = (e) => {
    setName(e.target.value);
  };

  const onSubmit = () => {
    const url = "scores/create";

    if (name.length == 0)
      return;

    const body = {
      name:name,
      time:seconds
    };

    const token = document.querySelector('meta[name="csrf-token"]').content;
    fetch(url, {
      method: "POST",
      headers: {
        "X-CSRF-Token": token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    })
      .then((response) => {
        if (response.ok) {
          return response.json();
        }
        throw new Error("Network response was not ok.");
      })
      .catch((error) => console.log(error.message));
      setScoreSubmitted(true)
  };

if(scoreSubmitted) {
  return <h2>Score submitted! Thanks for Playing!</h2>
}  

if(gameFinished) {
  return (
  <div id="end-game-container">
    <h1>Amazing! You found all the characters!</h1>
    <div>It took you {seconds} seconds to find them!</div>
 {(highscores.some((score) => score.time > seconds) || highscores.length < 5) && <div id="name-input">
        <h2>You reached a top 5 score! Enter your name for recognition!</h2>
        <input type="text" value={ name } onChange={ onChange } />
        <button onClick={ onSubmit }>Submit</button>
    </div> }
  </div>)
} else {

  return ( 
    <div id="highscore-game-container">
      <div id="highscores"><highscores className="underline">Highscores:</highscores> { highscores.map((score) => {
          return <div><column>Name:</column> {score.name} <br/> <column>Time:</column> {score.time}s</div>
        })}</div>
      <div id="game-container">
        <div id="head-bar">
          <h1>Where's Waldo?!</h1>
          <div id="timer">Timer: {seconds}s </div>
        </div>
         { foundMessage && <h2 className="text-4xl text-center text-amber-700 underline" >{foundMessage}</h2> }
        <div id="image-container">
          { foundCharacters.map((character) => {
            return <div className="marker" style={{ top: `${character.yStart - 1}%`, left: `${character.xStart - 1 }%`}}></div>
          })}
           {targeted && <div id="menu" style={{ top: `${targeted.y}%`, left: `${targeted.x}%`}} >
            {(characters).filter((char) => !foundCharacters.includes(char)).map((character) => {
              return <div onClick={ () => handleComparison(character)}> { character.name }</div>
            })}
            </div>}
          <img src="/images/waldo2.jpg" alt="" onClick={ handleClick }/>
          </div>
      </div>
      </div>
  )}
}