import "../components/Cards.css";

function CustomButton(props) {
  return (
    <>
      <div className="btn-container">
        <h1>{props.label}</h1>
        <button>Buy</button>
      </div>
    </>
  );
}

export default CustomButton;
