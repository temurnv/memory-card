
const Card = ({id, image, text, onClick}) => {
  return (
    <div className="card" onClick={() => onClick(id)}>
        <img src={image} alt={text} />
        <p>{text}</p>
    </div>
  )
}

export default Card