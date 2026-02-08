import ScoreBoard from './components/ScoreBoard'
import CardGrid from './components/CardGrid'
import './App.css'
import { useEffect, useState } from 'react'

const App = () => {

  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [cards, setCards] = useState([]);
  const [clickedIds, setClickedIds] = useState([]);

  useEffect(() => {
    async function fetchCards() {
      const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=10");
      const data = await res.json();

      const cardsData = data.results.map((pokemon, index) => ({
        id: index+1,
        image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index+1}.png`,
        text: pokemon.name,
      }));

      setCards(cardsData);      
    }

    fetchCards();
  }, []);





  useEffect(() => {
    const storedBest = localStorage.getItem("bestScore");
    if(storedBest) setBestScore(Number(storedBest));
  }, []);

  useEffect(() => {
    if(score > bestScore) {
      setBestScore(score);
      localStorage.setItem("bestScore", bestScore);
    }
    
  }, [bestScore, score]);





  function handleCardClick(id) {
    
    setClickedIds(prev => {
      if(prev.includes(id)) return [];
      return [...prev, id];
    })
    setCards(prevCards => shaffleCards(prevCards));
  }

  useEffect(() => {
    setScore(clickedIds.length);
    setBestScore(prev => {
      const newBest = Math.max(clickedIds.length, prev);
      localStorage.setItem("bestScore", newBest);
      return newBest;
    });
  }, [clickedIds]);

  function shaffleCards(array) {
    return [...array].sort(() => Math.random() - 0.5);
  }



  return (
    <div>
      <ScoreBoard score={score} bestScore={bestScore} />
      <CardGrid cards={cards} onClick={handleCardClick} />
    </div>
  )
}

export default App