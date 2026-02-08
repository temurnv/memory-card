
const ScoreBoard = ({score, bestScore}) => {
  return (
    <div className="scoreboard">
        <p>Score: {score}</p>
        <p>Best score: {bestScore}</p>
    </div>
  )
}

export default ScoreBoard