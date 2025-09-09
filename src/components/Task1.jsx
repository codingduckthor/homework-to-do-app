import "../components/Cards.css";

function Task1(props) {
  return (
    <>
      <div className="card">
        <div className="card-photo">
          <img src={props.src} alt="#" />
        </div>
        <div className="card-text">
          <h1>Имя: {props.name}</h1>
          <p>Возраст {props.age}</p>
        </div>
      </div>
    </>
  );
}

export default Task1;
