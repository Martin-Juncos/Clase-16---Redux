import { Link } from "react-router-dom";

/* eslint-disable react/prop-types */
function Card({ id, name, email }) {
  return (
    <div className="card">
      <Link to={`/detail/${id}`}>
        <h4>{name}</h4>
        <p>{email}</p>
      </Link>
    </div>
  );
}

export default Card;
