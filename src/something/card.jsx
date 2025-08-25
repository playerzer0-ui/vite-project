import PlaceHolder from "../assets/react.svg";


function Card({ title, content }) {
  return (
    <div className="card">
        <img src={PlaceHolder} className="logo" alt="Vite logo" />
        <h2 className="card-title">{title}</h2>
        <p>{content}</p>
    </div>
  );
}

export default Card;