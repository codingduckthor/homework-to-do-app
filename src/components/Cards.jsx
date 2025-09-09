import "../components/Cards.css";

function Cards(props) {
  return (
    <>
      <div className="card">
        <img src={props.img} alt="#" />
        <h1>{props.name}</h1>
        <h1>{props.age}</h1>
      </div>
    </>
  );
}

export default Cards;
