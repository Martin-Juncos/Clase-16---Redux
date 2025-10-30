import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

function Detail() {
  const { id } = useParams();
  const users = useSelector((state) => state.usersCopy);
  const user = users.find((user) => user.id === parseInt(id));
  return (
    <div>
      <h3>{user.name}</h3>
      <h2>{user.username}</h2>
      <p>{user.email}</p>
      <p>{user.phone}</p>
      <h3>{user.company.name}</h3>
      <p>{user.address.city}</p>
    </div>
  );
}

export default Detail;
