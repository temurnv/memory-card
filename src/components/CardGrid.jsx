import Card from "./Card";

const CardGrid = ({ cards, onClick }) => {
  return (
    <div className="section">
      {cards.map((card) => (
        <Card
          key={card.id}
          id={card.id}
          image={card.image}
          text={card.text}
          onClick={onClick}
        />
      ))}
    </div>
  );
};

export default CardGrid;
